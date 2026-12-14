import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { Router, Request, Response, NextFunction } from 'express';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const AUTH_FILE = path.resolve(DATA_DIR, 'owner-auth.json');

// Ephemeral in-memory fallback for token signing if SESSION_SECRET is unset
const EPHEMERAL_SIGNING_SECRET = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : EPHEMERAL_SIGNING_SECRET;
}

interface StoredOwnerAuth {
  salt: string;
  hash: string;
  claimedAt: string;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStoredAuth(): StoredOwnerAuth | null {
  try {
    if (!fs.existsSync(AUTH_FILE)) return null;
    const raw = fs.readFileSync(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed as StoredOwnerAuth;
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredAuth(record: StoredOwnerAuth): void {
  ensureDataDir();
  if (!AUTH_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid auth storage path.');
  }
  fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), { encoding: 'utf8', mode: 0o600 });
}

function hashPasscode(passcode: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPasscodeAgainstEnv(input: string, envPasscode: string): boolean {
  const inputDigest = crypto.createHash('sha256').update(input).digest();
  const envDigest = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(inputDigest, envDigest);
}

function verifyPasscodeAgainstStored(input: string, stored: StoredOwnerAuth): boolean {
  const derivedHex = crypto.scryptSync(input, stored.salt, 64).toString('hex');
  const a = Buffer.from(derivedHex, 'hex');
  const b = Buffer.from(stored.hash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function signSessionToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + 8 * 60 * 60 * 1000; // 8 hours
  const payload = Buffer.from(
    JSON.stringify({ sub: 'clinic-owner', iat: now, exp: expiresAt })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

export function verifySessionToken(token: string): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (decoded.sub !== 'clinic-owner' || typeof decoded.exp !== 'number') {
      return false;
    }
    return decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function requireOwnerAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'Owner authentication required.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ success: false, error: 'Session expired or invalid. Please sign in again.' });
    return;
  }

  next();
}

// Rate limiter specifically for owner login/setup attempts
const authAttempts = new Map<string, { count: number; resetAt: number }>();

function authRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const ip =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() ||
    req.socket.remoteAddress ||
    'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = authAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    authAttempts.set(ip, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  if (entry.count >= 15) {
    res.status(429).json({
      success: false,
      error: 'Too many authentication attempts. Please wait 15 minutes and try again.'
    });
    return;
  }

  entry.count += 1;
  next();
}

export const ownerAuthRouter = Router();

/**
 * GET /api/owner/status
 * Reports whether an owner passcode is configured via env or claimed on first run.
 */
ownerAuthRouter.get('/status', (req: Request, res: Response) => {
  const envConfigured = Boolean(process.env.OWNER_PASSCODE?.trim());
  const stored = readStoredAuth();
  res.json({
    success: true,
    envConfigured,
    isClaimed: Boolean(stored),
    needsSetup: !envConfigured && !stored
  });
});

/**
 * POST /api/owner/setup
 * One-time first-run owner passcode setup when OWNER_PASSCODE env var is not yet set.
 */
ownerAuthRouter.post('/setup', authRateLimiter, (req: Request, res: Response) => {
  const envPasscode = process.env.OWNER_PASSCODE?.trim();
  if (envPasscode) {
    res.status(409).json({
      success: false,
      error: 'Owner passcode is already configured via environment settings.'
    });
    return;
  }

  if (readStoredAuth()) {
    res.status(409).json({
      success: false,
      error: 'Owner passcode has already been claimed. Please sign in.'
    });
    return;
  }

  const passcode = req.body?.passcode;
  if (typeof passcode !== 'string' || passcode.length < 6 || passcode.length > 128) {
    res.status(400).json({
      success: false,
      error: 'Passcode must be between 6 and 128 characters.'
    });
    return;
  }

  const { salt, hash } = hashPasscode(passcode);
  writeStoredAuth({
    salt,
    hash,
    claimedAt: new Date().toISOString()
  });

  const session = signSessionToken();
  res.status(201).json({
    success: true,
    token: session.token,
    expiresAt: session.expiresAt
  });
});

/**
 * POST /api/owner/login
 * Verifies owner passcode against process.env.OWNER_PASSCODE (priority) or claimed scrypt hash.
 */
ownerAuthRouter.post('/login', authRateLimiter, (req: Request, res: Response) => {
  const passcode = req.body?.passcode;
  if (typeof passcode !== 'string' || passcode.length === 0 || passcode.length > 128) {
    res.status(400).json({ success: false, error: 'Please enter the owner passcode.' });
    return;
  }

  const envPasscode = process.env.OWNER_PASSCODE?.trim();
  if (envPasscode) {
    if (!verifyPasscodeAgainstEnv(passcode, envPasscode)) {
      res.status(401).json({ success: false, error: 'Incorrect owner passcode.' });
      return;
    }
    const session = signSessionToken();
    res.json({ success: true, token: session.token, expiresAt: session.expiresAt });
    return;
  }

  const stored = readStoredAuth();
  if (!stored) {
    res.status(400).json({
      success: false,
      error: 'Owner passcode has not been set up yet.'
    });
    return;
  }

  if (!verifyPasscodeAgainstStored(passcode, stored)) {
    res.status(401).json({ success: false, error: 'Incorrect owner passcode.' });
    return;
  }

  const session = signSessionToken();
  res.json({ success: true, token: session.token, expiresAt: session.expiresAt });
});

import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { getSupabaseAdmin, isSupabaseConfigured } from '../supabase.js';
import { appointmentRateLimiter } from '../rateLimiter.js';

export const galleryRouter = express.Router();

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOAD_DIR = path.resolve(DATA_DIR, 'uploads', 'gallery');
const GALLERY_META_FILE = path.resolve(DATA_DIR, 'gallery.json');
const HIDDEN_BUILTINS_FILE = path.resolve(DATA_DIR, 'gallery-hidden-builtins.json');
const OWNER_AUTH_FILE = path.resolve(DATA_DIR, 'owner-auth.json');

// Session signing secret kept strictly in server memory (or optional env var)
const RUNTIME_SESSION_SECRET =
  (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex'));

const ALLOWED_CATEGORIES = [
  'Clinic & Facilities',
  'Physiotherapy & Rehab',
  'Naturopathy & Yoga',
  'Ayurvedic Store',
  'Events & Camps'
] as const;

export interface GalleryPhotoRecord {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  filename?: string;
  created_at: string;
}

interface OwnerAuthRecord {
  salt: string;
  hash: string;
  updated_at: string;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SAFE_FILENAME_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/i;
const BUILTIN_PHOTO_IDS = [
  'builtin-physio',
  'builtin-naturopathy',
  'builtin-chiro',
  'builtin-cupping',
  'builtin-prosthetics'
] as const;

async function ensureStorageDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

function hashPasscode(passcode: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function constantTimeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyPasscodeAgainstRecord(passcode: string, record: OwnerAuthRecord): boolean {
  const { hash } = hashPasscode(passcode, record.salt);
  const bufA = Buffer.from(hash, 'hex');
  const bufB = Buffer.from(record.hash, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function readOwnerAuthFile(): Promise<OwnerAuthRecord | null> {
  try {
    const raw = await fs.readFile(OWNER_AUTH_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function signOwnerToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 12 * 60 * 60 * 1000; // 12 hours
  const payloadObj = {
    role: 'clinic_owner',
    exp: expiresAt,
    nonce: crypto.randomBytes(8).toString('hex')
  };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', RUNTIME_SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  return {
    token: `${payloadB64}.${signature}`,
    expiresAt
  };
}

function verifyOwnerToken(token: string): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payloadB64, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', RUNTIME_SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');

  if (!constantTimeCompareStrings(providedSig, expectedSig)) {
    return false;
  }

  try {
    const payloadJson = Buffer.from(payloadB64, 'base64url').toString('utf-8');
    const payload = JSON.parse(payloadJson);
    if (payload.role !== 'clinic_owner') return false;
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) return false;
    return true;
  } catch {
    return false;
  }
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Owner authentication is required for this action.'
    });
  }

  const token = authHeader.slice(7).trim();
  if (!verifyOwnerToken(token)) {
    return res.status(401).json({
      success: false,
      error: 'Owner session is invalid or expired. Please sign in again.'
    });
  }

  next();
}

function detectImageTypeFromMagicBytes(buf: Buffer): { ext: 'jpg' | 'png' | 'webp'; mime: string } | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }

  // WebP: RIFF .... WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }

  return null;
}

async function readLocalGallery(): Promise<GalleryPhotoRecord[]> {
  try {
    const raw = await fs.readFile(GALLERY_META_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalGallery(records: GalleryPhotoRecord[]): Promise<void> {
  await ensureStorageDirs();
  await fs.writeFile(GALLERY_META_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function readHiddenBuiltins(): Promise<string[]> {
  try {
    const raw = await fs.readFile(HIDDEN_BUILTINS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && BUILTIN_PHOTO_IDS.includes(id as any));
  } catch {
    return [];
  }
}

async function writeHiddenBuiltins(ids: string[]): Promise<void> {
  await ensureStorageDirs();
  const sanitized = Array.from(
    new Set(ids.filter((id) => BUILTIN_PHOTO_IDS.includes(id as any)))
  );
  await fs.writeFile(HIDDEN_BUILTINS_FILE, JSON.stringify(sanitized, null, 2), 'utf-8');
}

// ------------------------------------------------------------------
// 1. GET /api/gallery - Public list of owner-uploaded clinic photos
// ------------------------------------------------------------------
galleryRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const localPhotos = await readLocalGallery();
    const hiddenBuiltins = await readHiddenBuiltins();

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin();
      if (supabase) {
        const { data, error } = await supabase
          .from('clinic_photos')
          .select('id, title, category, caption, image_data, created_at')
          .order('created_at', { ascending: false })
          .limit(60);

        if (!error && Array.isArray(data)) {
          const supabasePhotos: GalleryPhotoRecord[] = data.map((row: any) => ({
            id: row.id,
            title: row.title,
            category: row.category,
            caption: row.caption || '',
            imageUrl: row.image_data,
            created_at: row.created_at
          }));

          // Merge without duplicates in case local cache also holds items
          const seenIds = new Set(supabasePhotos.map((p) => p.id));
          const merged = [
            ...supabasePhotos,
            ...localPhotos.filter((p) => !seenIds.has(p.id))
          ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

          return res.json({ success: true, photos: merged, hiddenBuiltins });
        }
      }
    }

    const sorted = [...localPhotos].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    return res.json({ success: true, photos: sorted, hiddenBuiltins });
  } catch (err) {
    console.error('[Gallery API] List error:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to load clinic photos at this time.'
    });
  }
});

// ------------------------------------------------------------------
// 2. GET /api/gallery/image/:filename - Serve local uploaded image
// ------------------------------------------------------------------
galleryRouter.get('/image/:filename', async (req: Request, res: Response) => {
  try {
    const { filename } = req.params;
    if (!filename || !SAFE_FILENAME_REGEX.test(filename)) {
      return res.status(400).json({ success: false, error: 'Invalid image reference.' });
    }

    const resolvedPath = path.resolve(UPLOAD_DIR, filename);
    if (!resolvedPath.startsWith(UPLOAD_DIR + path.sep)) {
      return res.status(403).json({ success: false, error: 'Access denied.' });
    }

    const data = await fs.readFile(resolvedPath);
    const ext = path.extname(filename).toLowerCase();
    const contentType =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';

    res.setHeader('Content-Type', contentType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(data);
  } catch {
    return res.status(404).json({ success: false, error: 'Photo not found.' });
  }
});

// ------------------------------------------------------------------
// 3. GET /api/gallery/owner-status - Check if passcode is configured
// ------------------------------------------------------------------
galleryRouter.get('/owner-status', async (_req: Request, res: Response) => {
  const envPasscode = process.env.OWNER_PASSCODE?.trim();
  if (envPasscode && envPasscode.length >= 6) {
    return res.json({ success: true, configured: true, mode: 'env' });
  }

  const record = await readOwnerAuthFile();
  return res.json({
    success: true,
    configured: Boolean(record),
    mode: record ? 'claimed' : 'unclaimed'
  });
});

// ------------------------------------------------------------------
// 4. POST /api/gallery/owner-setup - First-run owner passcode claim
// ------------------------------------------------------------------
galleryRouter.post(
  '/owner-setup',
  express.json({ limit: '10kb' }),
  appointmentRateLimiter,
  async (req: Request, res: Response) => {
    try {
      const envPasscode = process.env.OWNER_PASSCODE?.trim();
      if (envPasscode && envPasscode.length >= 6) {
        return res.status(409).json({
          success: false,
          error: 'An owner passcode is already configured by the server environment.'
        });
      }

      const existing = await readOwnerAuthFile();
      if (existing) {
        return res.status(409).json({
          success: false,
          error: 'Owner passcode has already been set. Please sign in.'
        });
      }

      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (passcode.length < 6 || passcode.length > 64) {
        return res.status(400).json({
          success: false,
          error: 'Please choose a passcode between 6 and 64 characters.'
        });
      }

      await ensureStorageDirs();
      const { salt, hash } = hashPasscode(passcode);
      const authRecord: OwnerAuthRecord = {
        salt,
        hash,
        updated_at: new Date().toISOString()
      };

      // Atomic exclusive write prevents race condition on first claim
      await fs.writeFile(OWNER_AUTH_FILE, JSON.stringify(authRecord, null, 2), {
        encoding: 'utf-8',
        flag: 'wx'
      });

      const session = signOwnerToken();
      return res.status(201).json({
        success: true,
        token: session.token,
        expiresAt: session.expiresAt
      });
    } catch (err: any) {
      if (err?.code === 'EEXIST') {
        return res.status(409).json({
          success: false,
          error: 'Owner passcode has already been claimed. Please sign in.'
        });
      }
      console.error('[Gallery API] Owner setup error:', err);
      return res.status(500).json({
        success: false,
        error: 'Could not save owner passcode.'
      });
    }
  }
);

// ------------------------------------------------------------------
// 5. POST /api/gallery/owner-login - Verify owner passcode
// ------------------------------------------------------------------
galleryRouter.post(
  '/owner-login',
  express.json({ limit: '10kb' }),
  appointmentRateLimiter,
  async (req: Request, res: Response) => {
    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (!passcode) {
        return res.status(400).json({
          success: false,
          error: 'Please enter the owner passcode.'
        });
      }

      const envPasscode = process.env.OWNER_PASSCODE?.trim();
      if (envPasscode && envPasscode.length >= 6) {
        if (!constantTimeCompareStrings(passcode, envPasscode)) {
          return res.status(401).json({
            success: false,
            error: 'Incorrect owner passcode.'
          });
        }
        const session = signOwnerToken();
        return res.json({ success: true, token: session.token, expiresAt: session.expiresAt });
      }

      const record = await readOwnerAuthFile();
      if (!record) {
        return res.status(400).json({
          success: false,
          error: 'Owner passcode has not been set up yet.'
        });
      }

      if (!verifyPasscodeAgainstRecord(passcode, record)) {
        return res.status(401).json({
          success: false,
          error: 'Incorrect owner passcode.'
        });
      }

      const session = signOwnerToken();
      return res.json({ success: true, token: session.token, expiresAt: session.expiresAt });
    } catch (err) {
      console.error('[Gallery API] Owner login error:', err);
      return res.status(500).json({
        success: false,
        error: 'Sign-in failed. Please try again.'
      });
    }
  }
);

// ------------------------------------------------------------------
// 6. POST /api/gallery - Authenticated owner photo upload
// ------------------------------------------------------------------
galleryRouter.post(
  '/',
  requireOwnerAuth,
  express.json({ limit: '6mb' }),
  appointmentRateLimiter,
  async (req: Request, res: Response) => {
    try {
      const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
      const category = typeof req.body?.category === 'string' ? req.body.category.trim() : '';
      const caption = typeof req.body?.caption === 'string' ? req.body.caption.trim() : '';
      const imageData = typeof req.body?.imageData === 'string' ? req.body.imageData.trim() : '';

      if (title.length < 2 || title.length > 80) {
        return res.status(400).json({
          success: false,
          error: 'Photo title must be between 2 and 80 characters.'
        });
      }

      if (!ALLOWED_CATEGORIES.includes(category as any)) {
        return res.status(400).json({
          success: false,
          error: 'Please select a valid gallery category.'
        });
      }

      if (caption.length > 250) {
        return res.status(400).json({
          success: false,
          error: 'Caption must be 250 characters or fewer.'
        });
      }

      const dataUrlMatch = /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/i.exec(imageData);
      if (!dataUrlMatch) {
        return res.status(400).json({
          success: false,
          error: 'Invalid image format. Please upload a JPEG, PNG, or WebP photo.'
        });
      }

      const buffer = Buffer.from(dataUrlMatch[2], 'base64');
      const maxBinaryBytes = 4.5 * 1024 * 1024;
      if (buffer.length === 0 || buffer.length > maxBinaryBytes) {
        return res.status(400).json({
          success: false,
          error: 'Photo size must be under 4.5 MB.'
        });
      }

      const verifiedType = detectImageTypeFromMagicBytes(buffer);
      if (!verifiedType) {
        return res.status(400).json({
          success: false,
          error: 'File content is not a valid JPEG, PNG, or WebP image.'
        });
      }

      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      const filename = `${id}.${verifiedType.ext}`;

      // Optional Supabase persistence if configured and table exists
      if (isSupabaseConfigured()) {
        const supabase = getSupabaseAdmin();
        if (supabase) {
          const normalizedDataUrl = `data:${verifiedType.mime};base64,${buffer.toString('base64')}`;
          const { data, error } = await supabase
            .from('clinic_photos')
            .insert([
              {
                id,
                title,
                category,
                caption,
                image_data: normalizedDataUrl
              }
            ])
            .select('id, title, category, caption, image_data, created_at')
            .single();

          if (!error && data) {
            return res.status(201).json({
              success: true,
              photo: {
                id: data.id,
                title: data.title,
                category: data.category,
                caption: data.caption || '',
                imageUrl: data.image_data,
                created_at: data.created_at
              }
            });
          }
          // Fall through cleanly to local file storage if clinic_photos table is not yet migrated
        }
      }

      await ensureStorageDirs();
      const destPath = path.resolve(UPLOAD_DIR, filename);
      if (!destPath.startsWith(UPLOAD_DIR + path.sep)) {
        return res.status(400).json({ success: false, error: 'Invalid upload destination.' });
      }

      await fs.writeFile(destPath, buffer);

      const newPhoto: GalleryPhotoRecord = {
        id,
        title,
        category,
        caption,
        imageUrl: `/api/gallery/image/${filename}`,
        filename,
        created_at: createdAt
      };

      const existing = await readLocalGallery();
      existing.unshift(newPhoto);
      await writeLocalGallery(existing);

      return res.status(201).json({
        success: true,
        photo: newPhoto
      });
    } catch (err) {
      console.error('[Gallery API] Upload error:', err);
      return res.status(500).json({
        success: false,
        error: 'Failed to save uploaded photo.'
      });
    }
  }
);

// ------------------------------------------------------------------
// 7. POST /api/gallery/restore-defaults - Restore default showcase photos
// ------------------------------------------------------------------
galleryRouter.post('/restore-defaults', requireOwnerAuth, async (_req: Request, res: Response) => {
  try {
    await writeHiddenBuiltins([]);
    return res.json({ success: true, hiddenBuiltins: [] });
  } catch (err) {
    console.error('[Gallery API] Restore defaults error:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to restore default showcase photos.'
    });
  }
});

// ------------------------------------------------------------------
// 8. DELETE /api/gallery/:id - Authenticated owner photo removal
// ------------------------------------------------------------------
galleryRouter.delete('/:id', requireOwnerAuth, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, error: 'Invalid photo ID.' });
    }

    // Handle deleting/hiding one of the built-in showcase photos
    if (BUILTIN_PHOTO_IDS.includes(id as any)) {
      const hidden = await readHiddenBuiltins();
      if (!hidden.includes(id)) {
        hidden.push(id);
        await writeHiddenBuiltins(hidden);
      }
      return res.json({ success: true, hiddenBuiltins: hidden });
    }

    if (!UUID_REGEX.test(id)) {
      return res.status(400).json({ success: false, error: 'Invalid photo ID.' });
    }

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin();
      if (supabase) {
        await supabase.from('clinic_photos').delete().eq('id', id);
      }
    }

    const existing = await readLocalGallery();
    const target = existing.find((p) => p.id === id);

    if (target?.filename && SAFE_FILENAME_REGEX.test(target.filename)) {
      const filePath = path.resolve(UPLOAD_DIR, target.filename);
      if (filePath.startsWith(UPLOAD_DIR + path.sep)) {
        await fs.unlink(filePath).catch(() => {});
      }
    }

    const remaining = existing.filter((p) => p.id !== id);
    if (remaining.length !== existing.length) {
      await writeLocalGallery(remaining);
    }

    return res.json({ success: true });
  } catch (err) {
    console.error('[Gallery API] Delete error:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to delete photo.'
    });
  }
});

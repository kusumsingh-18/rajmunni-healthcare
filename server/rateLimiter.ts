import { Request, Response, NextFunction } from 'express';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const ipRequestMap = new Map<string, RateLimitRecord>();

// Clean up stale entries every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of ipRequestMap.entries()) {
    if (now > record.resetTime) {
      ipRequestMap.delete(ip);
    }
  }
}, 10 * 60 * 1000);

/**
 * Basic in-memory rate limiter middleware for public submission endpoints.
 * Limits to 15 appointment submissions per 10 minutes per IP.
 */
export function appointmentRateLimiter(req: Request, res: Response, next: NextFunction) {
  const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() ||
                   req.socket.remoteAddress ||
                   'unknown';

  const windowMs = 10 * 60 * 1000; // 10 minutes
  const maxRequests = 15;
  const now = Date.now();

  const current = ipRequestMap.get(clientIp);

  if (!current || now > current.resetTime) {
    ipRequestMap.set(clientIp, {
      count: 1,
      resetTime: now + windowMs
    });
    return next();
  }

  if (current.count >= maxRequests) {
    const retryAfterSeconds = Math.ceil((current.resetTime - now) / 1000);
    res.setHeader('Retry-After', retryAfterSeconds);
    return res.status(429).json({
      success: false,
      error: 'Too many appointment requests from this connection. Please wait a few minutes before trying again or call our clinic directly at +91 89270 15850.'
    });
  }

  current.count += 1;
  next();
}

/**
 * Spam honeypot detection. If a hidden field is filled, reject quietly or with error.
 */
export function honeypotCheck(req: Request, res: Response, next: NextFunction) {
  const honeypot = req.body?.hp_website || req.body?.honeypot;
  if (honeypot && String(honeypot).trim().length > 0) {
    // Suspected automated bot submission
    return res.status(400).json({
      success: false,
      error: 'Invalid submission detected.'
    });
  }
  next();
}

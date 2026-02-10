import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const limiter = new Map<string, { count: number; expiresAt: number }>();

export async function hashPassword(password: string) { return bcrypt.hash(password, 10); }
export async function verifyPassword(password: string, hash: string) { return bcrypt.compare(password, hash); }

export function randomToken(size = 32) { return crypto.randomBytes(size).toString('hex'); }
export function sha256(value: string) { return crypto.createHash('sha256').update(value).digest('hex'); }

export function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const item = limiter.get(key);
  if (!item || item.expiresAt < now) {
    limiter.set(key, { count: 1, expiresAt: now + windowMs });
    return true;
  }
  item.count += 1;
  return item.count <= limit;
}

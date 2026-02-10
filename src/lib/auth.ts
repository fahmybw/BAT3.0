import { cookies } from 'next/headers';
import { prisma } from './db';
import { randomToken, sha256 } from './security';

const COOKIE = 'bat_session';

export async function createSession(userId: string, organizationId: string) {
  const token = randomToken();
  const tokenHash = sha256(token);
  await prisma.session.create({ data: { userId, organizationId, tokenHash, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14) } });
  cookies().set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' });
}

export async function getSession() {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({ where: { tokenHash: sha256(token) }, include: { user: true } as any });
  if (!session || session.expiresAt < new Date()) return null;
  return session;
}

export function clearSession() { cookies().delete(COOKIE); }

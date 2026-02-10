import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword, sha256 } from '@/lib/security';

export async function POST(req: Request) {
  const form = await req.formData(); const token = String(form.get('token')); const password = String(form.get('password'));
  const rec = await prisma.passwordResetToken.findFirst({ where: { tokenHash: sha256(token), usedAt: null, expiresAt: { gt: new Date() } } });
  if (!rec) return NextResponse.redirect(new URL('/reset-password', req.url));
  await prisma.user.update({ where: { id: rec.userId }, data: { passwordHash: await hashPassword(password) } });
  await prisma.passwordResetToken.update({ where: { id: rec.id }, data: { usedAt: new Date() } });
  return NextResponse.redirect(new URL('/sign-in', req.url));
}

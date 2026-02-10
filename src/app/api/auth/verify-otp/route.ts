import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { createSession } from '@/lib/auth';
import { rateLimit, sha256 } from '@/lib/security';

export async function POST(req: Request) {
  const form = await req.formData(); const email = String(form.get('email')); const otp = String(form.get('otp'));
  if (!rateLimit(`otp:${email}`)) return NextResponse.json({ error: 'rate-limited' }, { status: 429 });
  const user = await prisma.user.findUnique({ where: { email } }); if (!user) return NextResponse.redirect(new URL('/verify-otp', req.url));
  const token = await prisma.emailOtpToken.findFirst({ where: { userId: user.id, otpHash: sha256(otp), consumedAt: null, expiresAt: { gt: new Date() } }, orderBy: { createdAt: 'desc' } });
  if (!token) return NextResponse.redirect(new URL('/verify-otp?email=' + email, req.url));
  await prisma.emailOtpToken.update({ where: { id: token.id }, data: { consumedAt: new Date() } });
  const membership = await prisma.membership.findFirst({ where: { userId: user.id }, orderBy: { createdAt: 'asc' } }); if (!membership) return NextResponse.redirect(new URL('/sign-up', req.url));
  await createSession(user.id, membership.organizationId);
  return NextResponse.redirect(new URL('/app/dashboard', req.url));
}

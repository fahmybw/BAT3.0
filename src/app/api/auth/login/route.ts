import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { rateLimit, sha256, verifyPassword } from '@/lib/security';
import { sendEmail } from '@/lib/email';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  const form = await req.formData(); const email = String(form.get('email')); const password = String(form.get('password'));
  if (!rateLimit(`login:${email}`)) return NextResponse.json({ error: 'rate-limited' }, { status: 429 });
  const user = await prisma.user.findUnique({ where: { email } }); if (!user || !(await verifyPassword(password, user.passwordHash))) return NextResponse.redirect(new URL('/sign-in', req.url));
  if (!user.twoFaEnabled) {
    const membership = await prisma.membership.findFirst({ where: { userId: user.id } });
    if (membership) await createSession(user.id, membership.organizationId);
    return NextResponse.redirect(new URL('/app/dashboard', req.url));
  }
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  await prisma.emailOtpToken.create({ data: { userId: user.id, otpHash: sha256(otp), expiresAt: new Date(Date.now() + 10 * 60_000) } });
  await sendEmail(email, 'Your BAT login OTP', `<p>Your OTP code is <b>${otp}</b></p>`);
  return NextResponse.redirect(new URL('/verify-otp?email=' + encodeURIComponent(email), req.url));
}

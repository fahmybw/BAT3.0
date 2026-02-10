import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { randomToken, sha256, rateLimit } from '@/lib/security';
import { sendEmail } from '@/lib/email';

export async function POST(req: Request) {
  const form = await req.formData(); const email = String(form.get('email'));
  if (!rateLimit(`forgot:${email}`)) return NextResponse.json({ error: 'rate-limited' }, { status: 429 });
  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    const token = randomToken(24);
    await prisma.passwordResetToken.create({ data: { userId: user.id, tokenHash: sha256(token), expiresAt: new Date(Date.now() + 60 * 60_000) } });
    await sendEmail(email, 'BAT password reset', `<p>Reset token: <b>${token}</b></p><p>Open /reset-password?token=${token}</p>`);
  }
  return NextResponse.redirect(new URL('/sign-in', req.url));
}

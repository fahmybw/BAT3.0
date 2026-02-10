import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword } from '@/lib/security';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const email = String(form.get('email')); const password = String(form.get('password')); const name = String(form.get('name') || ''); const orgName = String(form.get('orgName'));
  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({ data: { email, passwordHash, name } });
  const org = await prisma.organization.create({ data: { name: orgName } });
  await prisma.membership.create({ data: { userId: user.id, organizationId: org.id, role: 'OWNER' } });
  await createSession(user.id, org.id);
  return NextResponse.redirect(new URL('/app/dashboard', req.url));
}

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'demo@bat.local';
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return;
  const user = await prisma.user.create({ data: { email, name: 'Demo User', passwordHash: await bcrypt.hash('password123', 10), twoFaEnabled: true } });
  const org = await prisma.organization.create({ data: { name: 'Demo Agency' } });
  await prisma.membership.create({ data: { userId: user.id, organizationId: org.id, role: 'OWNER' } });
  const source = await prisma.brainSource.create({ data: { organizationId: org.id, title: 'BAT Positioning', type: 'NOTE', content: 'BAT automates social operations from strategy to posting.' } });
  await prisma.brainIngestionSnapshot.create({ data: { organizationId: org.id, brainSourceId: source.id, textContent: source.content } });
  const thread = await prisma.chatThread.create({ data: { organizationId: org.id, userId: user.id, title: 'Welcome to BAT' } });
  await prisma.chatMessage.createMany({ data: [{ threadId: thread.id, role: 'USER', content: 'What is BAT?' }, { threadId: thread.id, role: 'ASSISTANT', content: 'BAT is your AI social media agency OS.' }] });
  await prisma.contentItem.create({ data: { organizationId: org.id, userId: user.id, channel: 'Instagram', purpose: 'Awareness', postType: 'Reel', tone: 'Bold', length: 'Short', audience: 'Founders', cta: 'Book a demo', output: 'Demo content output...' } });
  const cal = await prisma.contentCalendar.create({ data: { organizationId: org.id, goals: 'Growth', channels: 'Instagram,TikTok', cadence: 'Daily', themes: 'AI marketing', timeframe: '1 week' } });
  await prisma.calendarItem.create({ data: { organizationId: org.id, calendarId: cal.id, dateUtc: new Date(Date.now() + 3600_000), channel: 'Instagram', caption: 'Launch BAT now', hashtags: '#bat', creativeNotes: 'Neon gradient', status: 'APPROVED', scheduledAt: new Date(Date.now() - 60_000) } });
}

main().finally(() => prisma.$disconnect());

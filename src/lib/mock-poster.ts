import { prisma } from './db';

export async function postWithMock(calendarItemId: string, organizationId: string, channel: string, caption: string) {
  await prisma.postedLog.create({ data: { calendarItemId, organizationId, provider: 'MockPoster', payload: JSON.stringify({ channel, caption }) } });
}

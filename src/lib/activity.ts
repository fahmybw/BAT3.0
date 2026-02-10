import { prisma } from './db';

export async function logActivity(organizationId: string, type: string, metadata: unknown, userId?: string) {
  await prisma.activityLog.create({ data: { organizationId, type, metadata: JSON.stringify(metadata), userId } });
}

import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';

export default async function ChatPage({ searchParams }: { searchParams: { thread?: string } }) {
  const s = await getSession(); if (!s) return null;
  const threads = await prisma.chatThread.findMany({ where: { organizationId: s.organizationId }, orderBy: { updatedAt: 'desc' } });
  const threadId = searchParams.thread || threads[0]?.id;
  const messages = threadId ? await prisma.chatMessage.findMany({ where: { threadId }, orderBy: { createdAt: 'asc' } }) : [];
  return <div className="grid gap-4 md:grid-cols-[280px_1fr]"><div className="space-y-2 rounded-2xl border border-white/10 p-3"><form action="/api/chat" method="post"><input type="hidden" name="action" value="new-thread"/><button className="w-full rounded-xl bg-indigo-500 py-2 text-white">New chat</button></form>{threads.map(t=><a key={t.id} href={`/app/chat?thread=${t.id}`} className="block rounded-lg bg-muted p-2">{t.title}</a>)}</div><div className="rounded-2xl border border-white/10 p-4"><div className="mb-3 space-y-2">{messages.map(m=><div key={m.id} className="rounded-lg bg-muted p-2"><b>{m.role}:</b> {m.content}</div>)}</div>{threadId && <form action="/api/chat" method="post" className="flex gap-2"><input type="hidden" name="threadId" value={threadId}/><input type="hidden" name="action" value="message"/><input name="content" className="flex-1 rounded-xl border p-2 bg-card" placeholder="Ask BAT..."/><button className="rounded-xl bg-indigo-500 px-4 text-white">Send</button></form>}</div></div>;
}

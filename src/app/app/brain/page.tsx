import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { Card } from '@/components/ui/card';

export default async function BrainPage({ searchParams }: { searchParams: { q?: string } }) {
  const s = await getSession(); if (!s) return null;
  const sources = await prisma.brainSource.findMany({ where: { organizationId: s.organizationId }, orderBy: { createdAt: 'desc' } });
  const snapshots = await prisma.brainIngestionSnapshot.findMany({ where: { organizationId: s.organizationId, textContent: { contains: searchParams.q || '' } }, take: 20, orderBy: { createdAt: 'desc' }, include: { source: true } });
  return <div className="space-y-4"><h1 className="text-3xl font-bold">BAT Brain</h1>
    <Card><form action="/api/brain/sources" method="post" className="grid gap-2 md:grid-cols-5"><input name="title" placeholder="Title" className="rounded-xl border p-2 bg-card" required/><select name="type" className="rounded-xl border p-2 bg-card"><option>NOTE</option><option>URL</option><option>FILE</option></select><input name="content" placeholder="Note text or URL" className="rounded-xl border p-2 bg-card md:col-span-2" required/><button className="rounded-xl bg-indigo-500 text-white">Add Source</button></form></Card>
    <Card><h2 className="font-semibold">Sources</h2><div className="mt-2 grid gap-2">{sources.map(x=><div key={x.id} className="flex items-center justify-between rounded-lg bg-muted p-2"><span>{x.title} ({x.type})</span><form action="/api/brain/ingest" method="post"><input type="hidden" name="id" value={x.id}/><button className="rounded-lg border px-2 py-1">Ingest</button></form></div>)}</div></Card>
    <Card><form className="mb-2"><input name="q" placeholder="Search memory" defaultValue={searchParams.q} className="rounded-xl border p-2 bg-card"/></form><div className="space-y-2">{snapshots.map(s=> <div key={s.id} className="rounded-lg bg-muted p-2 text-sm"><p className="font-semibold">{s.source.title}</p><p>{s.textContent.slice(0,180)}...</p></div>)}</div></Card>
  </div>;
}

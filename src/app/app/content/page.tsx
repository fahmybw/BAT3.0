import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { ContentForm } from '@/components/features/content-form';

export default async function ContentPage(){ const s=await getSession(); if(!s) return null; const items=await prisma.contentItem.findMany({where:{organizationId:s.organizationId},orderBy:{createdAt:'desc'},take:20});
return <div className="space-y-4"><h1 className="text-3xl font-bold">Create Content</h1><ContentForm /><div className="grid gap-3">{items.map(i=><div key={i.id} className="rounded-xl bg-muted p-3"><p className="text-xs text-slate-400">{i.channel} • {i.postType}</p><pre className="whitespace-pre-wrap text-sm">{i.output}</pre></div>)}</div></div>}

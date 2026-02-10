import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { logActivity } from '@/lib/activity';

export async function POST(req: Request){ const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); const f=await req.formData(); const title=String(f.get('title')); const type=String(f.get('type')) as any; const content=String(f.get('content')); const source=await prisma.brainSource.create({data:{organizationId:s.organizationId,title,type,content}}); await prisma.brainWorkflow.create({data:{organizationId:s.organizationId,brainSourceId:source.id,frequency:'MANUAL'}}); await logActivity(s.organizationId,'brain.source.created',{title},s.userId); return NextResponse.redirect(new URL('/app/brain', req.url)); }

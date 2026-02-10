import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { fetchUrlText } from '@/lib/fetch-text';

export async function POST(req: Request){ const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); const f=await req.formData(); const id=String(f.get('id')); const source=await prisma.brainSource.findUnique({where:{id}}); if(!source) return NextResponse.redirect(new URL('/app/brain', req.url)); const text=source.type==='URL'? await fetchUrlText(source.content) : source.content; await prisma.brainIngestionSnapshot.create({data:{organizationId:s.organizationId,brainSourceId:id,textContent:text}}); await prisma.brainWorkflow.updateMany({where:{brainSourceId:id},data:{nextRunAt:new Date(Date.now()+24*60*60_000)}}); return NextResponse.redirect(new URL('/app/brain', req.url)); }

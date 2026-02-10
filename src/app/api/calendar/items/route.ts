import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: Request){const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); const f=await req.formData(); const id=String(f.get('id')); const status=String(f.get('status')) as any; await prisma.calendarItem.update({where:{id},data:{status,scheduledAt: status==='APPROVED'? new Date(): null}}); return NextResponse.redirect(new URL('/app/calendar', req.url)); }

import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { generateText } from '@/lib/ai';

export async function POST(req: Request){ const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); const f=await req.formData(); const goals=String(f.get('goals')); const channels=String(f.get('channels')); const cadence=String(f.get('cadence')); const themes=String(f.get('themes')); const timeframe=String(f.get('timeframe')); const cal=await prisma.contentCalendar.create({data:{organizationId:s.organizationId,goals,channels,cadence,themes,timeframe}}); for(let i=1;i<=7;i++){ const caption=await generateText(`Create social post idea for day ${i}. Goals:${goals} themes:${themes}`,'Mock calendar caption'); await prisma.calendarItem.create({data:{organizationId:s.organizationId,calendarId:cal.id,dateUtc:new Date(Date.now()+i*24*60*60_000),channel:channels.split(',')[0]||'Instagram',caption,hashtags:'#bat #ai',creativeNotes:'Use futuristic gradient visuals',status:'DRAFT'}});} return NextResponse.redirect(new URL('/app/calendar', req.url)); }

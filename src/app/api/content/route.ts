import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { generateText } from '@/lib/ai';

export async function POST(req: Request){ const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); const f=await req.formData(); const data=Object.fromEntries(f.entries()) as Record<string,string>; const output=await generateText(`Generate ${data.postType} content for ${data.channel}. Purpose: ${data.purpose}. Tone:${data.tone}. Length:${data.length}. Audience:${data.audience}. CTA:${data.cta}. Extra:${data.extraInput||''}`,'Generated BAT content draft.'); await prisma.contentItem.create({data:{organizationId:s.organizationId,userId:s.userId,channel:data.channel,purpose:data.purpose,postType:data.postType,tone:data.tone,length:data.length,audience:data.audience,cta:data.cta,extraInput:data.extraInput||'',output}}); return NextResponse.redirect(new URL('/app/content', req.url)); }

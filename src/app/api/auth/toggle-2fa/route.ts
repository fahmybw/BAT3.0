import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: Request){const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); await prisma.user.update({where:{id:s.user.id},data:{twoFaEnabled:!s.user.twoFaEnabled}}); return NextResponse.redirect(new URL('/app/settings', req.url));}

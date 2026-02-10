import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { hashPassword, verifyPassword } from '@/lib/security';

export async function POST(req: Request){const s=await getSession(); if(!s) return NextResponse.redirect(new URL('/sign-in', req.url)); const f=await req.formData(); const currentPassword=String(f.get('currentPassword')); const newPassword=String(f.get('newPassword')); if(!(await verifyPassword(currentPassword,s.user.passwordHash))) return NextResponse.redirect(new URL('/app/settings', req.url)); await prisma.user.update({where:{id:s.user.id},data:{passwordHash:await hashPassword(newPassword)}}); return NextResponse.redirect(new URL('/app/settings', req.url));}

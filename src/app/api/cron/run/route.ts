import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { fetchUrlText } from '@/lib/fetch-text';
import { postWithMock } from '@/lib/mock-poster';

export async function GET(){
  const dueWorkflows=await prisma.brainWorkflow.findMany({where:{frequency:'DAILY',nextRunAt:{lte:new Date()}},include:{source:true}});
  for(const wf of dueWorkflows){ if(wf.source.type==='URL'){ const text=await fetchUrlText(wf.source.content); await prisma.brainIngestionSnapshot.create({data:{organizationId:wf.organizationId,brainSourceId:wf.brainSourceId,textContent:text}}); await prisma.brainWorkflow.update({where:{id:wf.id},data:{nextRunAt:new Date(Date.now()+24*60*60_000)}});} }
  const duePosts=await prisma.calendarItem.findMany({where:{status:'APPROVED',postedAt:null,scheduledAt:{lte:new Date()}}});
  for(const item of duePosts){ await postWithMock(item.id,item.organizationId,item.channel,item.caption); await prisma.calendarItem.update({where:{id:item.id},data:{postedAt:new Date(),status:'POSTED'}}); }
  return NextResponse.json({ok:true, workflows:dueWorkflows.length, posts:duePosts.length});
}

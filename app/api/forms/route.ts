import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';
import { nanoid } from 'nanoid';
import { z } from 'zod';
const prisma=new PrismaClient();
const Body=z.object({title:z.string().min(3),sessionDate:z.string(),trainerName:z.string().min(2),location:z.string().min(2)});
export async function POST(req:NextRequest){const s=await getServerSession(authOptions as any); if(!s?.user?.email) return NextResponse.json({error:'Unauthorized'},{status:401}); const data=Body.parse(await req.json()); const base=data.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'').slice(0,40); const slug=`${base}-${nanoid(6)}`; const owner=await prisma.user.findUnique({where:{email:s.user.email!}}); const form=await prisma.form.create({data:{title:data.title,sessionDate:new Date(data.sessionDate),trainerName:data.trainerName,location:data.location,slug,ownerId:owner!.id}}); return NextResponse.json({form},{status:201});}
export async function GET(req:NextRequest){const s=await getServerSession(authOptions as any); if(!s?.user?.email) return NextResponse.json({error:'Unauthorized'},{status:401}); const url=new URL(req.url); const mine=url.searchParams.get('mine'); const owner=await prisma.user.findUnique({where:{email:s.user.email!}}); const where=mine?{ownerId:owner!.id}:{ }; const forms=await prisma.form.findMany({where,orderBy:{createdAt:'desc'},select:{id:true,title:true,createdAt:true,slug:true,isOpen:true}}); const withCounts=await Promise.all(forms.map(async f=>({...f,responses:await prisma.response.count({where:{formId:f.id}})}))); return NextResponse.json({forms:withCounts});}

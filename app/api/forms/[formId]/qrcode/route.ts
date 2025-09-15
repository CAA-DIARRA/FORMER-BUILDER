import { PrismaClient } from '@prisma/client';
import QRCode from 'qrcode';
const prisma=new PrismaClient();
export async function GET(_:Request,{params}:{params:{formId:string}}){const form=await prisma.form.findUnique({where:{id:params.formId}}); if(!form) return new Response('Not found',{status:404}); const url=`${process.env.NEXT_PUBLIC_BASE_URL}/f/${form.slug}`; const png=await QRCode.toBuffer(url,{width:512,margin:1}); return new Response(png,{headers:{'content-type':'image/png'}});}

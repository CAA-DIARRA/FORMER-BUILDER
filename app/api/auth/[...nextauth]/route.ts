import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma=new PrismaClient();
export const authOptions={providers:[Credentials({name:'Credentials',credentials:{email:{},password:{}},async authorize(c){const u=await prisma.user.findUnique({where:{email:c!.email}}); if(!u||!u.passwordHash) return null; const ok=await bcrypt.compare(c!.password,u.passwordHash); return ok?{id:u.id,email:u.email,name:u.name}:null;}})],session:{strategy:'jwt'}};
const handler=NextAuth(authOptions as any); export {handler as GET, handler as POST};

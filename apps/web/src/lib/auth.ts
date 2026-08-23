<<<<<<< ours
<<<<<<< ours
import NextAuth from 'next-auth';import Credentials from 'next-auth/providers/credentials';import {compare} from 'bcryptjs';import {prisma} from '@vereins-tool/db';
export const {handlers,auth,signIn,signOut}=NextAuth({session:{strategy:'jwt'},pages:{signIn:'/login'},providers:[Credentials({credentials:{email:{},password:{}},authorize:async(c)=>{const email=String(c?.email??'').toLowerCase();const password=String(c?.password??'');const user=await prisma.user.findUnique({where:{email}});if(!user)return null;const ok=await compare(password,user.passwordHash);if(!ok)return null;return {id:user.id,email:user.email,name:user.name};}})],callbacks:{jwt:async({token,user})=>{if(user?.id)token.sub=user.id;return token},session:async({session,token})=>{if(session.user)session.user.id=token.sub!;return session}}});
=======
=======
>>>>>>> theirs
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { prisma } from "@vereins-tool/db";
export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (c) => {
        const email = String(c?.email ?? "").toLowerCase();
        const password = String(c?.password ?? "");
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;
        const ok = await compare(password, user.passwordHash);
        if (!ok) return null;
        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user?.id) token.sub = user.id;
      return token;
    },
    session: async ({ session, token }) => {
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

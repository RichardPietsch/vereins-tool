<<<<<<< ours
<<<<<<< ours
import {notFound,redirect} from 'next/navigation';import {auth} from './auth';import {prisma} from '@vereins-tool/db';
export async function requireUser(){const s=await auth();if(!s?.user?.id)redirect('/login');return s.user as {id:string;email?:string|null;name?:string|null}}
export async function requireOperator(){const u=await requireUser();const roles=await prisma.operatorMembership.findMany({where:{userId:u.id}});if(!roles.length)redirect('/app/tsv-vielfalt/dashboard');return {user:u,roles:roles.map(r=>r.role)}}
export async function requireTenantBySlug(slug:string){const u=await requireUser();const tenant=await prisma.tenant.findUnique({where:{slug},include:{memberships:{where:{userId:u.id}}}});if(!tenant||tenant.memberships.length===0)notFound();return {user:u,tenant,role:tenant.memberships[0]!.role}}
=======
=======
>>>>>>> theirs
import { notFound, redirect } from "next/navigation";
import { auth } from "./auth";
import { prisma } from "@vereins-tool/db";
export async function requireUser() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  return s.user as { id: string; email?: string | null; name?: string | null };
}
export async function requireOperator() {
  const u = await requireUser();
  const roles = await prisma.operatorMembership.findMany({
    where: { userId: u.id },
  });
  if (!roles.length) redirect("/app/tsv-vielfalt/dashboard");
  return { user: u, roles: roles.map((r) => r.role) };
}
export async function requireTenantBySlug(slug: string) {
  const u = await requireUser();
  const tenant = await prisma.tenant.findUnique({
    where: { slug },
    include: { memberships: { where: { userId: u.id } } },
  });
  if (!tenant || tenant.memberships.length === 0) notFound();
  return { user: u, tenant, role: tenant.memberships[0]!.role };
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

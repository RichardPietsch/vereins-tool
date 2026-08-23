import { notFound, redirect } from "next/navigation";
import { prisma } from "@vereins-tool/db";
import {
  canCompleteTenantOnboarding,
  canManageTenants,
  canUseControlPlane,
} from "@vereins-tool/domain";
import { auth } from "./auth";

export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  return session.user as {
    id: string;
    email?: string | null;
    name?: string | null;
  };
}

export async function requireOperator() {
  const user = await requireUser();
  const memberships = await prisma.operatorMembership.findMany({
    where: { userId: user.id },
  });
  const roles = memberships.map((membership) => membership.role);
  if (!canUseControlPlane(roles)) redirect("/");

  return { user, roles };
}

export async function requireTenantManager() {
  const context = await requireOperator();
  if (!canManageTenants(context.roles)) notFound();

  return context;
}

export async function requireTenantBySlug(slug: string) {
  const user = await requireUser();
  const tenant = await prisma.tenant.findUnique({
    where: { slug },
    include: { memberships: { where: { userId: user.id } } },
  });
  if (!tenant || tenant.memberships.length === 0) notFound();

  return { user, tenant, role: tenant.memberships[0]!.role };
}

export async function requireOnboardingManagerBySlug(slug: string) {
  const context = await requireTenantBySlug(slug);
  if (!canCompleteTenantOnboarding(context.role)) notFound();

  return context;
}

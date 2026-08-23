import { notFound, redirect } from "next/navigation";
import { prisma } from "@vereins-tool/db";
import {
  canCompleteTenantOnboarding,
  canManageTenants,
  canUseControlPlane,
} from "@vereins-tool/domain";
import { auth } from "./auth";

export async function requireUser(redirectTo = "/") {
  const session = await auth();
  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=${encodeURIComponent(redirectTo)}`);
  }

  return session.user as {
    id: string;
    email?: string | null;
    name?: string | null;
  };
}

export async function requireOperator() {
  const user = await requireUser("/control/customers");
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
  const user = await requireUser(`/app/${slug}/dashboard`);
  const tenant = await prisma.tenant.findUnique({
    where: { slug },
    include: { memberships: { where: { userId: user.id } } },
  });
  if (!tenant) notFound();

  const membership = tenant.memberships[0];
  if (membership) return { user, tenant, role: membership.role };

  // Betreiber erhalten keinen Tenant-Kontext. Ein Wechsel in die
  // Vereinsansicht führt ausschließlich in die getrennte, sichere Vorschau.
  const operatorMemberships = await prisma.operatorMembership.findMany({
    where: { userId: user.id },
    select: { role: true },
  });
  if (
    canUseControlPlane(
      operatorMemberships.map((operatorMembership) => operatorMembership.role),
    )
  ) {
    redirect(`/control/tenants/${tenant.id}/preview?from=tenant`);
  }

  notFound();
}

export async function requireOnboardingManagerBySlug(slug: string) {
  const context = await requireTenantBySlug(slug);
  if (!canCompleteTenantOnboarding(context.role)) notFound();

  return context;
}

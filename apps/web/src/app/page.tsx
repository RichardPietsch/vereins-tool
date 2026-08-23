import Link from "next/link";
import { auth } from "@/lib/auth";
import { logoutAction } from "@/lib/actions";
import { prisma } from "@vereins-tool/db";
import { canUseControlPlane } from "@vereins-tool/domain";

export default async function Home() {
  const session = await auth();
  const userId = session?.user?.id;
  const [operatorMemberships, tenantMemberships] = userId
    ? await Promise.all([
        prisma.operatorMembership.findMany({
          where: { userId },
          select: { role: true },
        }),
        prisma.tenantMembership.findMany({
          where: { userId },
          include: {
            tenant: { select: { id: true, name: true, slug: true } },
          },
        }),
      ])
    : [[], []];
  const hasControlAccess = canUseControlPlane(
    operatorMemberships.map((membership) => membership.role),
  );
  const previewTenant = hasControlAccess
    ? await prisma.tenant.findUnique({
        where: { slug: "tsv-vielfalt" },
        select: { id: true, name: true },
      })
    : null;
  const tenants = [
    ...new Map(
      tenantMemberships.map((membership) => [
        membership.tenant.id,
        membership.tenant,
      ]),
    ).values(),
  ];

  return (
    <main className="mx-auto max-w-5xl p-8">
      <section className="card">
        <h1 className="text-3xl font-bold">Modulare Vereinsplattform</h1>
        <p className="mt-2 text-slate-700">
          Vertikaler Prototyp mit Betreiber-Control-Plane, Tenant-Plane,
          Capabilities und Auditierbarkeit.
        </p>
        {!userId ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="btn"
              href="/login?callbackUrl=%2Fcontrol%2Fcustomers"
            >
              Betreiber-Demo öffnen
            </Link>
            <Link
              className="btn"
              href="/login?callbackUrl=%2Fapp%2Ftsv-vielfalt%2Fdashboard"
            >
              Vereins-Demo öffnen
            </Link>
          </div>
        ) : (
          <div className="mt-6">
            <p className="muted">
              Angemeldet als {session.user?.name ?? session.user?.email}
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {hasControlAccess && (
                <Link className="btn" href="/control/customers">
                  Zur Control-Plane
                </Link>
              )}
              {previewTenant && (
                <Link
                  className="btn"
                  href={`/control/tenants/${previewTenant.id}/preview`}
                >
                  Sichere Vereinsansicht: {previewTenant.name}
                </Link>
              )}
              {tenants.map((tenant) => (
                <Link
                  className="btn"
                  href={`/app/${tenant.slug}/dashboard`}
                  key={tenant.id}
                >
                  Vereinsdashboard: {tenant.name}
                </Link>
              ))}
              <form action={logoutAction}>
                <button className="btn">Abmelden</button>
              </form>
            </div>
            {!hasControlAccess && tenants.length === 0 && (
              <p className="mt-3 text-amber-800">
                Diesem Konto ist noch kein Arbeitsbereich zugeordnet.
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

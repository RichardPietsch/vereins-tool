import { prisma } from "@vereins-tool/db";
import { widgetRegistry } from "@/lib/widgets";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Preview({
  params,
  searchParams,
}: {
  params: Promise<{ tenantId: string }>;
  searchParams: Promise<{ from?: string }>;
}) {
  const [{ tenantId }, { from }] = await Promise.all([params, searchParams]);
  const t = await prisma.tenant.findUnique({
    where: { id: tenantId },
    include: { tenantCapabilities: true },
  });
  if (!t) notFound();

  const active = t.tenantCapabilities
    .filter((c) => c.status === "ENABLED")
    .map((c) => c.capabilityId);
  return (
    <section>
      <h1 className="text-2xl font-bold">Sichere Vorschau: {t.name}</h1>
      <p className="muted">
        Keine echte Impersonation; Navigation und Widgets werden aus
        Konfiguration und Demo-Rolle abgeleitet.
      </p>
      {from === "tenant" && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-amber-900">
          Betreiberkonten erhalten bewusst keinen Zugriff auf Vereinsdaten. Sie
          wurden deshalb in diese sichere Konfigurationsvorschau weitergeleitet.
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        <Link className="btn" href={`/control/tenants/${t.id}/configuration`}>
          Zur Tenant-Konfiguration
        </Link>
        <Link className="btn" href="/control/customers">
          Zur Kundenübersicht
        </Link>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {widgetRegistry
          .filter((w) => active.includes(w.capability))
          .map((w) => (
            <div className="card" key={w.id}>
              <span className="badge">{w.capability}</span>
              <h2 className="font-semibold">{w.title}</h2>
              <p>{w.emptyState}</p>
            </div>
          ))}
      </div>
    </section>
  );
}

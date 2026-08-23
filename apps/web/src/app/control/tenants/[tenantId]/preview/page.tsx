<<<<<<< ours
<<<<<<< ours
import {prisma} from '@vereins-tool/db';import {widgetRegistry} from '@/lib/widgets';export default async function Preview({params}:{params:{tenantId:string}}){const t=await prisma.tenant.findUniqueOrThrow({where:{id:params.tenantId},include:{tenantCapabilities:true}});const active=t.tenantCapabilities.filter(c=>c.status==='ENABLED').map(c=>c.capabilityId);return <section><h1 className="text-2xl font-bold">Sichere Vorschau: {t.name}</h1><p className="muted">Keine echte Impersonation; Navigation und Widgets werden aus Konfiguration und Demo-Rolle abgeleitet.</p><div className="mt-4 grid gap-3 md:grid-cols-3">{widgetRegistry.filter(w=>active.includes(w.capability)).map(w=><div className="card" key={w.id}><span className="badge">{w.capability}</span><h2 className="font-semibold">{w.title}</h2><p>{w.emptyState}</p></div>)}</div></section>}
=======
=======
>>>>>>> theirs
import { prisma } from "@vereins-tool/db";
import { widgetRegistry } from "@/lib/widgets";
export default async function Preview({
  params,
}: {
  params: Promise<{ tenantId: string }>;
}) {
  const { tenantId } = await params;
  const t = await prisma.tenant.findUniqueOrThrow({
    where: { id: tenantId },
    include: { tenantCapabilities: true },
  });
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
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

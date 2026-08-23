<<<<<<< ours
<<<<<<< ours
import {requireTenantBySlug} from '@/lib/security';import {prisma} from '@vereins-tool/db';export default async function Features({params}:{params:{tenantSlug:string}}){const {tenant}=await requireTenantBySlug(params.tenantSlug);const caps=await prisma.tenantCapability.findMany({where:{tenantId:tenant.id},orderBy:{capabilityId:'asc'}});return <section><h1 className="text-2xl font-bold">Alle Funktionen</h1><p className="muted">Personalisierung versteckt keine Funktionen vollständig; Gründe und Abhängigkeiten bleiben sichtbar.</p><div className="mt-4 grid gap-3 md:grid-cols-2">{caps.map(c=><div className="card" key={c.id}><b>{c.capabilityId}</b><p><span className="badge">{c.status}</span> {c.source}</p><p className="muted">{c.reason}</p></div>)}</div></section>}
=======
=======
>>>>>>> theirs
import { requireTenantBySlug } from "@/lib/security";
import { prisma } from "@vereins-tool/db";
export default async function Features({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const { tenant } = await requireTenantBySlug(tenantSlug);
  const caps = await prisma.tenantCapability.findMany({
    where: { tenantId: tenant.id },
    orderBy: { capabilityId: "asc" },
  });
  return (
    <section>
      <h1 className="text-2xl font-bold">Alle Funktionen</h1>
      <p className="muted">
        Personalisierung versteckt keine Funktionen vollständig; Gründe und
        Abhängigkeiten bleiben sichtbar.
      </p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {caps.map((c) => (
          <div className="card" key={c.id}>
            <b>{c.capabilityId}</b>
            <p>
              <span className="badge">{c.status}</span> {c.source}
            </p>
            <p className="muted">{c.reason}</p>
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

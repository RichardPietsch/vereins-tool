<<<<<<< ours
<<<<<<< ours
import {requireTenantBySlug} from '@/lib/security';import {prisma} from '@vereins-tool/db';import {visibleWidgets} from '@/lib/widgets';import {MockAssistantProvider} from '@vereins-tool/domain';import Link from 'next/link';export default async function Dashboard({params,searchParams}:{params:{tenantSlug:string};searchParams:{scope?:string}}){const {tenant,role}=await requireTenantBySlug(params.tenantSlug);const caps=await prisma.tenantCapability.findMany({where:{tenantId:tenant.id}});const active=caps.filter(c=>c.status==='ENABLED').map(c=>c.capabilityId);const recommended=caps.filter(c=>c.status==='RECOMMENDED').map(c=>c.capabilityId);const scope=searchParams.scope;const widgets=visibleWidgets(active,role,scope);const hints=new MockAssistantProvider().getHints({openTasks:3,capabilities:active,recommended});return <section><h1 className="text-2xl font-bold">Dashboard</h1><p className="muted">Dynamisch aus Capabilities, Rolle und Spartenkontext zusammengesetzt.</p><div className="my-4 flex gap-2"><Link className="btn" href="?">Zentral</Link><Link className="btn" href="?scope=shooting">Sportschießen</Link><Link className="btn" href="?scope=swimming">Schwimmen</Link><Link className="btn" href="?scope=dance">Tanz</Link></div><div className="grid gap-4 md:grid-cols-3">{widgets.map(w=><div className="card" key={w.id}><span className="badge">{w.capability}</span><h2 className="mt-2 font-semibold">{w.title}</h2><p>{w.emptyState}</p></div>)}</div><div className="card mt-4"><h2 className="font-semibold">Mock-Assistent</h2>{hints.map(h=><p key={h}>• {h}</p>)}</div></section>}
=======
=======
>>>>>>> theirs
import { requireTenantBySlug } from "@/lib/security";
import { prisma } from "@vereins-tool/db";
import { visibleWidgets } from "@/lib/widgets";
import { MockAssistantProvider } from "@vereins-tool/domain";
import Link from "next/link";
export default async function Dashboard({
  params,
  searchParams,
}: {
  params: Promise<{ tenantSlug: string }>;
  searchParams: Promise<{ scope?: string }>;
}) {
  const { tenantSlug } = await params;
  const query = await searchParams;
  const { tenant, role } = await requireTenantBySlug(tenantSlug);
  const caps = await prisma.tenantCapability.findMany({
    where: { tenantId: tenant.id },
  });
  const active = caps
    .filter((c) => c.status === "ENABLED")
    .map((c) => c.capabilityId);
  const recommended = caps
    .filter((c) => c.status === "RECOMMENDED")
    .map((c) => c.capabilityId);
  const scope = query.scope;
  const widgets = visibleWidgets(active, role, scope);
  const hints = new MockAssistantProvider().getHints({
    openTasks: 3,
    capabilities: active,
    recommended,
  });
  return (
    <section>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="muted">
        Dynamisch aus Capabilities, Rolle und Spartenkontext zusammengesetzt.
      </p>
      <div className="my-4 flex gap-2">
        <Link className="btn" href="?">
          Zentral
        </Link>
        <Link className="btn" href="?scope=shooting">
          Sportschießen
        </Link>
        <Link className="btn" href="?scope=swimming">
          Schwimmen
        </Link>
        <Link className="btn" href="?scope=dance">
          Tanz
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {widgets.map((w) => (
          <div className="card" key={w.id}>
            <span className="badge">{w.capability}</span>
            <h2 className="mt-2 font-semibold">{w.title}</h2>
            <p>{w.emptyState}</p>
          </div>
        ))}
      </div>
      <div className="card mt-4">
        <h2 className="font-semibold">Mock-Assistent</h2>
        {hints.map((h) => (
          <p key={h}>• {h}</p>
        ))}
      </div>
    </section>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

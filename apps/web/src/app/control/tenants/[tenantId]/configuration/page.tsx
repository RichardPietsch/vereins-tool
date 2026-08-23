<<<<<<< ours
<<<<<<< ours
import Link from 'next/link';import {prisma} from '@vereins-tool/db';import {inviteAction} from '@/lib/actions';export default async function Config({params}:{params:{tenantId:string}}){const t=await prisma.tenant.findUniqueOrThrow({where:{id:params.tenantId},include:{organizationUnits:true,tenantCapabilities:true,auditEvents:{orderBy:{createdAt:'desc'},take:10}}});return <section><h1 className="text-2xl font-bold">Tenant-Konfiguration: {t.name}</h1><div className="mt-4 flex gap-3"><Link className="btn" href={`/control/tenants/${t.id}/preview`}>Vorschau als Vereinsadministrator</Link><form action={inviteAction}><input type="hidden" name="tenantId" value={t.id}/><button className="btn">Einladung an Mailpit senden</button></form></div><div className="mt-6 grid gap-4 lg:grid-cols-3"><div className="card"><h2 className="font-semibold">Vereinsprofil</h2><pre className="mt-2 whitespace-pre-wrap text-xs">{JSON.stringify(t.profile,null,2)}</pre></div><div className="card"><h2 className="font-semibold">Organisationsbaum</h2>{t.organizationUnits.map(o=><p key={o.id}>{o.parentId?'↳':'●'} {o.name} <span className="badge">{o.type}</span></p>)}</div><div className="card"><h2 className="font-semibold">Audit</h2>{t.auditEvents.map(a=><p className="text-sm" key={a.id}>{a.message}</p>)}</div></div><div className="card mt-4"><h2 className="font-semibold">Capability-Auflösung</h2><div className="grid gap-2 md:grid-cols-2">{t.tenantCapabilities.map(c=><div className="rounded border p-3" key={c.id}><b>{c.capabilityId}</b><p><span className="badge">{c.status}</span> Quelle: {c.source}</p><p className="muted">{c.reason}</p></div>)}</div></div></section>}
=======
=======
>>>>>>> theirs
import Link from "next/link";
import { prisma } from "@vereins-tool/db";
import { inviteAction } from "@/lib/actions";
export default async function Config({
  params,
}: {
  params: Promise<{ tenantId: string }>;
}) {
  const { tenantId } = await params;
  const t = await prisma.tenant.findUniqueOrThrow({
    where: { id: tenantId },
    include: {
      organizationUnits: true,
      tenantCapabilities: true,
      auditEvents: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
  return (
    <section>
      <h1 className="text-2xl font-bold">Tenant-Konfiguration: {t.name}</h1>
      <div className="mt-4 flex gap-3">
        <Link className="btn" href={`/control/tenants/${t.id}/preview`}>
          Vorschau als Vereinsadministrator
        </Link>
        <form action={inviteAction}>
          <input type="hidden" name="tenantId" value={t.id} />
          <button className="btn">Einladung an Mailpit senden</button>
        </form>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card">
          <h2 className="font-semibold">Vereinsprofil</h2>
          <pre className="mt-2 whitespace-pre-wrap text-xs">
            {JSON.stringify(t.profile, null, 2)}
          </pre>
        </div>
        <div className="card">
          <h2 className="font-semibold">Organisationsbaum</h2>
          {t.organizationUnits.map((o) => (
            <p key={o.id}>
              {o.parentId ? "↳" : "●"} {o.name}{" "}
              <span className="badge">{o.type}</span>
            </p>
          ))}
        </div>
        <div className="card">
          <h2 className="font-semibold">Audit</h2>
          {t.auditEvents.map((a) => (
            <p className="text-sm" key={a.id}>
              {a.message}
            </p>
          ))}
        </div>
      </div>
      <div className="card mt-4">
        <h2 className="font-semibold">Capability-Auflösung</h2>
        <div className="grid gap-2 md:grid-cols-2">
          {t.tenantCapabilities.map((c) => (
            <div className="rounded border p-3" key={c.id}>
              <b>{c.capabilityId}</b>
              <p>
                <span className="badge">{c.status}</span> Quelle: {c.source}
              </p>
              <p className="muted">{c.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

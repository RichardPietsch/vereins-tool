<<<<<<< ours
<<<<<<< ours
import {requireTenantBySlug} from '@/lib/security';import {prisma} from '@vereins-tool/db';import {completeTaskAction} from '@/lib/actions';export default async function Onboarding({params}:{params:{tenantSlug:string}}){const {tenant}=await requireTenantBySlug(params.tenantSlug);const plan=await prisma.onboardingPlan.findFirst({where:{tenantId:tenant.id},include:{tasks:{orderBy:{sortOrder:'asc'}}}});const caps=await prisma.tenantCapability.findMany({where:{tenantId:tenant.id,status:'ENABLED'}});return <section><h1 className="text-2xl font-bold">Onboarding</h1><div className="mt-4 grid gap-4 md:grid-cols-2"><div className="card"><h2 className="font-semibold">Vom Betreiber vorbereitet</h2><p>Vereinsname: {tenant.name}</p><p>Vertragspaket: vorbereitet</p><p>Aktivierte Module: {caps.length}</p><p>Primärer Ansprechpartner: verein-admin@local.test</p></div><div className="card"><h2 className="font-semibold">Vom Verein zu bestätigen</h2>{plan?.tasks.map(task=><form action={completeTaskAction} className="mt-3 rounded border p-3" key={task.id}><input type="hidden" name="taskId" value={task.id}/><input type="hidden" name="slug" value={tenant.slug}/><b>{task.title}</b><p className="muted">{task.description} · {task.effortMinutes} Minuten · {task.required?'Pflicht':'Optional'}</p><span className="badge">{task.status}</span>{task.status!=='DONE'&&<button className="btn ml-3">Abschließen</button>}</form>)}</div></div></section>}
=======
=======
>>>>>>> theirs
import { requireTenantBySlug } from "@/lib/security";
import { prisma } from "@vereins-tool/db";
import { completeTaskAction } from "@/lib/actions";
export default async function Onboarding({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const { tenant } = await requireTenantBySlug(tenantSlug);
  const plan = await prisma.onboardingPlan.findFirst({
    where: { tenantId: tenant.id },
    include: { tasks: { orderBy: { sortOrder: "asc" } } },
  });
  const caps = await prisma.tenantCapability.findMany({
    where: { tenantId: tenant.id, status: "ENABLED" },
  });
  return (
    <section>
      <h1 className="text-2xl font-bold">Onboarding</h1>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="card">
          <h2 className="font-semibold">Vom Betreiber vorbereitet</h2>
          <p>Vereinsname: {tenant.name}</p>
          <p>Vertragspaket: vorbereitet</p>
          <p>Aktivierte Module: {caps.length}</p>
          <p>Primärer Ansprechpartner: verein-admin@local.test</p>
        </div>
        <div className="card">
          <h2 className="font-semibold">Vom Verein zu bestätigen</h2>
          {plan?.tasks.map((task) => (
            <form
              action={completeTaskAction}
              className="mt-3 rounded border p-3"
              key={task.id}
            >
              <input type="hidden" name="taskId" value={task.id} />
              <input type="hidden" name="slug" value={tenant.slug} />
              <b>{task.title}</b>
              <p className="muted">
                {task.description} · {task.effortMinutes} Minuten ·{" "}
                {task.required ? "Pflicht" : "Optional"}
              </p>
              <span className="badge">{task.status}</span>
              {task.status !== "DONE" && (
                <button className="btn ml-3">Abschließen</button>
              )}
            </form>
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

<<<<<<< ours
<<<<<<< ours
import Link from 'next/link';import {prisma} from '@vereins-tool/db';export default async function Customers(){const customers=await prisma.customerAccount.findMany({include:{tenants:{include:{tenantCapabilities:true,onboardingPlans:{include:{tasks:true}}}},subscriptions:{include:{entitlements:true}}},orderBy:{createdAt:'asc'}});return <section><div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Kundenübersicht</h1><Link className="btn" href="/control/customers/new">Neuen Kunden anlegen</Link></div><input className="input my-4" placeholder="Suchen und filtern (Demo)"/><div className="overflow-hidden rounded-xl border bg-white"><table className="w-full text-sm"><thead className="bg-slate-200 text-left"><tr><th className="p-3">Kunde</th><th>Nummer</th><th>Tenants</th><th>Status</th><th>Profil</th><th>Größe</th><th>Paket</th><th>Onboarding</th><th>Module</th><th>Aufgaben</th></tr></thead><tbody>{customers.map(c=><tr className="border-t" key={c.id}><td className="p-3"><Link className="font-semibold underline" href={`/control/customers/${c.id}`}>{c.name}</Link></td><td>{c.customerNumber}</td><td>{c.tenants.length}</td><td>{c.tenants.map(t=><span className="badge mr-1" key={t.id}>{t.status}</span>)}</td><td>{c.tenants[0]?.profile && JSON.stringify((c.tenants[0].profile as any).activityTypes)}</td><td>{c.tenants[0]?.memberCount??0}</td><td>{c.packageName}</td><td>{c.tenants[0]?.onboardingPlans[0]?.tasks.filter(t=>t.status==='DONE').length??0}/{c.tenants[0]?.onboardingPlans[0]?.tasks.length??0}</td><td>{c.tenants[0]?.tenantCapabilities.filter(m=>m.status==='ENABLED').length??0}</td><td>Konfiguration prüfen</td></tr>)}</tbody></table></div></section>}
=======
=======
>>>>>>> theirs
import Link from "next/link";
import { prisma } from "@vereins-tool/db";
export default async function Customers() {
  const customers = await prisma.customerAccount.findMany({
    include: {
      tenants: {
        include: {
          tenantCapabilities: true,
          onboardingPlans: { include: { tasks: true } },
        },
      },
      subscriptions: { include: { entitlements: true } },
    },
    orderBy: { createdAt: "asc" },
  });
  return (
    <section>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Kundenübersicht</h1>
        <Link className="btn" href="/control/customers/new">
          Neuen Kunden anlegen
        </Link>
      </div>
      <input className="input my-4" placeholder="Suchen und filtern (Demo)" />
      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-200 text-left">
            <tr>
              <th className="p-3">Kunde</th>
              <th>Nummer</th>
              <th>Tenants</th>
              <th>Status</th>
              <th>Profil</th>
              <th>Größe</th>
              <th>Paket</th>
              <th>Onboarding</th>
              <th>Module</th>
              <th>Aufgaben</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr className="border-t" key={c.id}>
                <td className="p-3">
                  <Link
                    className="font-semibold underline"
                    href={`/control/customers/${c.id}`}
                  >
                    {c.name}
                  </Link>
                </td>
                <td>{c.customerNumber}</td>
                <td>{c.tenants.length}</td>
                <td>
                  {c.tenants.map((t) => (
                    <span className="badge mr-1" key={t.id}>
                      {t.status}
                    </span>
                  ))}
                </td>
                <td>
                  {c.tenants[0]?.profile &&
                    JSON.stringify(c.tenants[0].profile)}
                </td>
                <td>{c.tenants[0]?.memberCount ?? 0}</td>
                <td>{c.packageName}</td>
                <td>
                  {c.tenants[0]?.onboardingPlans[0]?.tasks.filter(
                    (t) => t.status === "DONE",
                  ).length ?? 0}
                  /{c.tenants[0]?.onboardingPlans[0]?.tasks.length ?? 0}
                </td>
                <td>
                  {c.tenants[0]?.tenantCapabilities.filter(
                    (m) => m.status === "ENABLED",
                  ).length ?? 0}
                </td>
                <td>Konfiguration prüfen</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

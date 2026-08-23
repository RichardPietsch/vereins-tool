<<<<<<< ours
<<<<<<< ours
import Link from 'next/link';import {prisma} from '@vereins-tool/db';export default async function Detail({params}:{params:{customerId:string}}){const c=await prisma.customerAccount.findUniqueOrThrow({where:{id:params.customerId},include:{tenants:true,contacts:true,subscriptions:{include:{entitlements:true}}}});return <section><h1 className="text-2xl font-bold">{c.name}</h1><div className="mt-4 grid gap-4 md:grid-cols-2"><div className="card"><h2 className="font-semibold">Kundendaten</h2><p>{c.customerNumber} · {c.packageName}</p><p>Kontakt: {c.contacts[0]?.email}</p></div><div className="card"><h2 className="font-semibold">Tenants</h2>{c.tenants.map(t=><p key={t.id}><Link className="underline" href={`/control/tenants/${t.id}/configuration`}>{t.name}</Link> · {t.status}</p>)}</div></div></section>}
=======
=======
>>>>>>> theirs
import Link from "next/link";
import { prisma } from "@vereins-tool/db";
export default async function Detail({
  params,
}: {
  params: Promise<{ customerId: string }>;
}) {
  const { customerId } = await params;
  const c = await prisma.customerAccount.findUniqueOrThrow({
    where: { id: customerId },
    include: {
      tenants: true,
      contacts: true,
      subscriptions: { include: { entitlements: true } },
    },
  });
  return (
    <section>
      <h1 className="text-2xl font-bold">{c.name}</h1>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="card">
          <h2 className="font-semibold">Kundendaten</h2>
          <p>
            {c.customerNumber} · {c.packageName}
          </p>
          <p>Kontakt: {c.contacts[0]?.email}</p>
        </div>
        <div className="card">
          <h2 className="font-semibold">Tenants</h2>
          {c.tenants.map((t) => (
            <p key={t.id}>
              <Link
                className="underline"
                href={`/control/tenants/${t.id}/configuration`}
              >
                {t.name}
              </Link>{" "}
              · {t.status}
            </p>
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

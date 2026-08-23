<<<<<<< ours
<<<<<<< ours
import Link from 'next/link';import {requireTenantBySlug} from '@/lib/security';import {logoutAction} from '@/lib/actions';export default async function TenantLayout({children,params}:{children:React.ReactNode;params:{tenantSlug:string}}){const {tenant}=await requireTenantBySlug(params.tenantSlug);return <div className="min-h-screen bg-emerald-50"><header className="border-b bg-white p-4"><div className="mx-auto flex max-w-6xl justify-between"><b>{tenant.name}</b><nav className="flex gap-4"><Link href={`/app/${tenant.slug}/onboarding`}>Onboarding</Link><Link href={`/app/${tenant.slug}/dashboard`}>Dashboard</Link><Link href={`/app/${tenant.slug}/features`}>Alle Funktionen</Link><form action={logoutAction}><button className="underline">Logout</button></form></nav></div></header><main className="mx-auto max-w-6xl p-6">{children}</main></div>}
=======
=======
>>>>>>> theirs
import Link from "next/link";
import { requireTenantBySlug } from "@/lib/security";
import { logoutAction } from "@/lib/actions";
export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const { tenant } = await requireTenantBySlug(tenantSlug);
  return (
    <div className="min-h-screen bg-emerald-50">
      <header className="border-b bg-white p-4">
        <div className="mx-auto flex max-w-6xl justify-between">
          <b>{tenant.name}</b>
          <nav className="flex gap-4">
            <Link href={`/app/${tenant.slug}/onboarding`}>Onboarding</Link>
            <Link href={`/app/${tenant.slug}/dashboard`}>Dashboard</Link>
            <Link href={`/app/${tenant.slug}/features`}>Alle Funktionen</Link>
            <form action={logoutAction}>
              <button className="underline">Logout</button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-6">{children}</main>
    </div>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

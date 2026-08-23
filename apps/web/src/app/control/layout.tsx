<<<<<<< ours
<<<<<<< ours
import Link from 'next/link';import {logoutAction} from '@/lib/actions';import {requireOperator} from '@/lib/security';export default async function ControlLayout({children}:{children:React.ReactNode}){await requireOperator();return <div className="min-h-screen bg-slate-950 text-slate-100"><aside className="fixed inset-y-0 w-64 border-r border-slate-800 p-5"><h2 className="text-xl font-bold">Betreiber</h2><nav className="mt-8 grid gap-2"><Link href="/control/customers">Kunden</Link><Link href="/control/customers/new">Neuer Kunde</Link></nav><form action={logoutAction} className="absolute bottom-5"><button className="text-sm underline">Logout</button></form></aside><main className="ml-64 min-h-screen bg-slate-100 p-8 text-slate-950">{children}</main></div>}
=======
=======
>>>>>>> theirs
import Link from "next/link";
import { logoutAction } from "@/lib/actions";
import { requireOperator } from "@/lib/security";
export default async function ControlLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireOperator();
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 w-64 border-r border-slate-800 p-5">
        <h2 className="text-xl font-bold">Betreiber</h2>
        <nav className="mt-8 grid gap-2">
          <Link href="/control/customers">Kunden</Link>
          <Link href="/control/customers/new">Neuer Kunde</Link>
        </nav>
        <form action={logoutAction} className="absolute bottom-5">
          <button className="text-sm underline">Logout</button>
        </form>
      </aside>
      <main className="ml-64 min-h-screen bg-slate-100 p-8 text-slate-950">
        {children}
      </main>
    </div>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

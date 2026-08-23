<<<<<<< ours
<<<<<<< ours
import Link from 'next/link';export default function Home(){return <main className="mx-auto max-w-5xl p-8"><section className="card"><h1 className="text-3xl font-bold">Modulare Vereinsplattform</h1><p className="mt-2 text-slate-700">Vertikaler Prototyp mit Betreiber-Control-Plane, Tenant-Plane, Capabilities und Auditierbarkeit.</p><div className="mt-6 flex gap-3"><Link className="btn" href="/control/customers">Zur Control-Plane</Link><Link className="btn" href="/app/tsv-vielfalt/dashboard">Zum Vereinsdashboard</Link></div></section></main>}
=======
=======
>>>>>>> theirs
import Link from "next/link";
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <section className="card">
        <h1 className="text-3xl font-bold">Modulare Vereinsplattform</h1>
        <p className="mt-2 text-slate-700">
          Vertikaler Prototyp mit Betreiber-Control-Plane, Tenant-Plane,
          Capabilities und Auditierbarkeit.
        </p>
        <div className="mt-6 flex gap-3">
          <Link className="btn" href="/control/customers">
            Zur Control-Plane
          </Link>
          <Link className="btn" href="/app/tsv-vielfalt/dashboard">
            Zum Vereinsdashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

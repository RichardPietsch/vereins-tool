<<<<<<< ours
<<<<<<< ours
import {createCustomerAction} from '@/lib/actions';import {templates} from '@vereins-tool/domain';export default function NewCustomer(){return <section className="max-w-4xl"><h1 className="text-2xl font-bold">Neuer Kunde</h1><ol className="my-4 grid grid-cols-4 gap-2 text-xs">{['Kundendaten','Tenant','Profil','Sparten','Vorlage','Capabilities','Kontakt','Vorschau'].map((s,i)=><li className="rounded bg-white p-2" key={s}>{i+1}. {s}</li>)}</ol><form action={createCustomerAction} className="card grid gap-4"><p className="muted">Mehrstufiger Wizard als serverseitig validierter Prototyp. Abbruch erzeugt keine aktiven Mandanten.</p><input className="input" name="customerName" placeholder="Kundenname" defaultValue="Neuer Mehrspartenverein e.V."/><input className="input" name="tenantName" placeholder="Vereinsname" defaultValue="Neuer Mehrspartenverein"/><input className="input" name="slug" placeholder="tenant-slug" defaultValue={`demo-${Date.now()}`}/><input className="input" name="memberCount" type="number" defaultValue="620"/><input className="input" name="contactEmail" type="email" defaultValue="verein-admin@local.test"/><div className="rounded-lg bg-emerald-50 p-3">Vorlage: {templates.find(t=>t.key==='multi-section-sports-club')?.name}; Sparten: Sportschießen, Schwimmen, Tanz; aktivierte Fachmodule inkl. Jugend-Schutzworkflow.</div><button className="btn">Vorschau prüfen und anlegen</button></form></section>}
=======
=======
>>>>>>> theirs
import { createCustomerAction } from "@/lib/actions";
import { templates } from "@vereins-tool/domain";
export default function NewCustomer() {
  return (
    <section className="max-w-4xl">
      <h1 className="text-2xl font-bold">Neuer Kunde</h1>
      <ol className="my-4 grid grid-cols-4 gap-2 text-xs">
        {[
          "Kundendaten",
          "Tenant",
          "Profil",
          "Sparten",
          "Vorlage",
          "Capabilities",
          "Kontakt",
          "Vorschau",
        ].map((s, i) => (
          <li className="rounded bg-white p-2" key={s}>
            {i + 1}. {s}
          </li>
        ))}
      </ol>
      <form action={createCustomerAction} className="card grid gap-4">
        <p className="muted">
          Mehrstufiger Wizard als serverseitig validierter Prototyp. Abbruch
          erzeugt keine aktiven Mandanten.
        </p>
        <input
          className="input"
          name="customerName"
          placeholder="Kundenname"
          defaultValue="Neuer Mehrspartenverein e.V."
        />
        <input
          className="input"
          name="tenantName"
          placeholder="Vereinsname"
          defaultValue="Neuer Mehrspartenverein"
        />
        <input
          className="input"
          name="slug"
          placeholder="tenant-slug"
          defaultValue={`demo-${Date.now()}`}
        />
        <input
          className="input"
          name="memberCount"
          type="number"
          defaultValue="620"
        />
        <input
          className="input"
          name="contactEmail"
          type="email"
          defaultValue="verein-admin@local.test"
        />
        <div className="rounded-lg bg-emerald-50 p-3">
          Vorlage:{" "}
          {templates.find((t) => t.key === "multi-section-sports-club")?.name};
          Sparten: Sportschießen, Schwimmen, Tanz; aktivierte Fachmodule inkl.
          Jugend-Schutzworkflow.
        </div>
        <button className="btn">Vorschau prüfen und anlegen</button>
      </form>
    </section>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

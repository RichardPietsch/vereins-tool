<<<<<<< ours
<<<<<<< ours
import {loginAction} from '@/lib/actions';export default function Login({searchParams}:{searchParams:{callbackUrl?:string}}){return <main className="mx-auto mt-20 max-w-md card"><h1 className="text-2xl font-bold">Anmeldung</h1><p className="muted">Lokaler Demo-Login ohne externe OAuth-Dienste.</p><form action={loginAction} className="mt-6 space-y-4"><input type="hidden" name="redirectTo" value={searchParams.callbackUrl??'/control/customers'}/><label className="block">E-Mail<input className="input mt-1" name="email" type="email" defaultValue="operator@local.test"/></label><label className="block">Passwort<input className="input mt-1" name="password" type="password" defaultValue="DemoPasswort!2026"/></label><button className="btn">Einloggen</button></form></main>}
=======
=======
>>>>>>> theirs
import { loginAction } from "@/lib/actions";
export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const query = await searchParams;
  return (
    <main className="mx-auto mt-20 max-w-md card">
      <h1 className="text-2xl font-bold">Anmeldung</h1>
      <p className="muted">Lokaler Demo-Login ohne externe OAuth-Dienste.</p>
      <form action={loginAction} className="mt-6 space-y-4">
        <input
          type="hidden"
          name="redirectTo"
          value={query.callbackUrl ?? "/control/customers"}
        />
        <label className="block">
          E-Mail
          <input
            className="input mt-1"
            name="email"
            type="email"
            defaultValue="operator@local.test"
          />
        </label>
        <label className="block">
          Passwort
          <input
            className="input mt-1"
            name="password"
            type="password"
            defaultValue="DemoPasswort!2026"
          />
        </label>
        <button className="btn">Einloggen</button>
      </form>
    </main>
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

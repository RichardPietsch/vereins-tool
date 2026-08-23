import { loginAction } from "@/lib/actions";
import { safeInternalRedirect } from "@/lib/redirects";
import Link from "next/link";

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const { callbackUrl, error } = await searchParams;
  const redirectTo = safeInternalRedirect(
    callbackUrl ?? null,
    "/control/customers",
  );
  const isTenantLogin = redirectTo.startsWith("/app/");

  return (
    <main className="mx-auto mt-20 max-w-md card">
      <h1 className="text-2xl font-bold">Anmeldung</h1>
      <p className="muted">Lokaler Demo-Login ohne externe OAuth-Dienste.</p>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-800" role="alert">
          Anmeldung fehlgeschlagen. Bitte Zugangsdaten prüfen.
        </p>
      )}
      <form action={loginAction} className="mt-6 space-y-4">
        <input type="hidden" name="redirectTo" value={redirectTo} />
        <label className="block">
          E-Mail
          <input
            className="input mt-1"
            name="email"
            type="email"
            defaultValue={
              isTenantLogin ? "verein-admin@local.test" : "operator@local.test"
            }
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
      <Link className="mt-5 inline-block underline" href="/">
        Zurück zur Startseite
      </Link>
    </main>
  );
}

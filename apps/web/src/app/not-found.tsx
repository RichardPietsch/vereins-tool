import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto mt-20 max-w-xl card">
      <p className="badge">404</p>
      <h1 className="mt-3 text-2xl font-bold">Seite nicht gefunden</h1>
      <p className="mt-2 text-slate-700">
        Die Seite existiert nicht oder ist für das angemeldete Konto nicht
        freigegeben.
      </p>
      <Link className="btn mt-6 inline-block" href="/">
        Zum passenden Arbeitsbereich
      </Link>
    </main>
  );
}

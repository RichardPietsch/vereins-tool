# Vereinsplattform Prototyp

Mandantenfähige SaaS-Grundlage als modularer Monolith mit Betreiber-Control-Plane (`/control`) und Vereins-/Tenant-Plane (`/app/[tenantSlug]`). Die Produktquelldokumente `docs/product/personas.md`, `docs/product/user-stories.md` und `docs/product/prototype-flows.md` waren im leeren Repository nicht vorhanden und müssen fachlich ergänzt werden. Die aus dem ursprünglichen Scaffold rekonstruierte Scope-Bewertung, der heutige Funktionsumfang und die priorisierte Weiterentwicklung sind nun separat dokumentiert.

## Stack und Versionen

Node.js 22 LTS, pnpm 9, TypeScript strict, Next.js 15 App Router, React 19, Tailwind CSS 3, Prisma 6, PostgreSQL 16, Auth.js/NextAuth 5 beta, Zod, Vitest, Playwright, ESLint, Prettier und Pino-Vorbereitung.

## Lokaler Start

```bash
cp .env.example .env
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Docker Desktop:

```bash
cp .env.example .env
docker compose up --build
```

Der Docker-Build installiert Abhängigkeiten reproduzierbar aus dem Lockfile, generiert den Prisma Client und kompiliert die Next.js-Anwendung. Der einmalige `migrate`-Container synchronisiert und seedet die lokale Demo-Datenbank, bevor der gebaute Webserver startet. URLs: Webanwendung http://localhost:3000, Mailpit http://localhost:8025. Details stehen in `docs/development/local-setup.md`.

## Demo-Zugänge

Alle nutzen ausschließlich lokal dokumentierte Demo-Passwörter: `DemoPasswort!2026`.

- Betreiber: `operator@local.test`
- Vereinsadmin: `verein-admin@local.test`
- Schießsportleitung: `schiesssportleitung@local.test`

## Wichtige Routen

- `/control/customers` Kundenübersicht
- `/control/customers/new` Wizard-Prototyp für Mehrspartenverein mit 620 Mitgliedern
- `/control/tenants/[tenantId]/configuration` Capability-Auflösung, Audit, Einladung
- `/control/tenants/[tenantId]/preview` sichere Vorschau ohne Impersonation
- `/app/tsv-vielfalt/onboarding` vorbereitetes Onboarding
- `/app/tsv-vielfalt/dashboard?scope=shooting|swimming|dance` dynamisches Dashboard
- `/app/tsv-vielfalt/features` alle Funktionen mit Gründen

## Produkt- und Entwicklungsstand

- [`docs/product/scope-assessment.md`](docs/product/scope-assessment.md): rekonstruierter Ausgangsauftrag und Gap-Analyse
- [`docs/development/current-capabilities.md`](docs/development/current-capabilities.md): belastbarer Ist-Funktionsumfang und bewusste Grenzen
- [`docs/development/roadmap.md`](docs/development/roadmap.md): priorisierte Entwicklungsroadmap mit Abnahmekriterien

## Befehle

`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm db:reset`, `pnpm format`.

## Annahmen und Einschränkungen

Fachregeln für Schützen-, Schwimm-, Tanz- und Jugendmodule sind ausdrücklich Demo-Regeln und fachlich/rechtlich zu validieren. Es gibt keine produktive KI, keine echte Zahlungsabwicklung, keine echte Support-Impersonation und keine rechtssicheren Spezialfachfunktionen. Row-Level Security ist als spätere Defense-in-Depth-Maßnahme dokumentiert; aktuell erzwingt die Anwendung Tenant-Kontext und Repositories.

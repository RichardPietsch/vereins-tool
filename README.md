# Vereinsplattform Prototyp

Mandantenfähige SaaS-Grundlage als modularer Monolith mit Betreiber-Control-Plane (`/control`) und Vereins-/Tenant-Plane (`/app/[tenantSlug]`). Die Produktquelldokumente `docs/product/personas.md`, `docs/product/user-stories.md` und `docs/product/prototype-flows.md` waren im leeren Repository nicht vorhanden und müssen fachlich ergänzt werden.

## Stack und Versionen
<<<<<<< ours
<<<<<<< ours
Node.js 22 LTS, pnpm 9, TypeScript strict, Next.js 15 App Router, React 19, Tailwind CSS 3, Prisma 6, PostgreSQL 16, Auth.js/NextAuth 5 beta, Zod, Vitest, Playwright, ESLint, Prettier und Pino-Vorbereitung.

## Lokaler Start
=======
=======
>>>>>>> theirs

Node.js 22 LTS, pnpm 9, TypeScript strict, Next.js 15 App Router, React 19, Tailwind CSS 3, Prisma 6, PostgreSQL 16, Auth.js/NextAuth 5 beta, Zod, Vitest, Playwright, ESLint, Prettier und Pino-Vorbereitung.

## Lokaler Start

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
```bash
cp .env.example .env
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```
<<<<<<< ours
<<<<<<< ours
Docker Desktop:
=======

Docker Desktop:

>>>>>>> theirs
=======

Docker Desktop:

>>>>>>> theirs
```bash
cp .env.example .env
docker compose up --build
```
<<<<<<< ours
<<<<<<< ours
Der Docker-Build führt kein `prisma generate` mehr aus. Stattdessen generieren `migrate` und `web` den Prisma Client beim Containerstart im DB-Paket mit der Runtime-`DATABASE_URL` aus Compose. URLs: Webanwendung http://localhost:3000, Mailpit http://localhost:8025. Details stehen in `docs/development/local-setup.md`.

## Demo-Zugänge
Alle nutzen ausschließlich lokal dokumentierte Demo-Passwörter: `DemoPasswort!2026`.
=======
=======
>>>>>>> theirs

Der Docker-Build generiert den Prisma Client und kompiliert die Next.js-Anwendung im Image. Beim Start synchronisiert der einmalige `migrate`-Container das Schema und seedet die Demo-Daten; erst danach startet `web` den gebauten Produktionsserver. URLs: Webanwendung http://localhost:3000, Mailpit http://localhost:8025. Details stehen in `docs/development/local-setup.md`.

## Demo-Zugänge

Alle nutzen ausschließlich lokal dokumentierte Demo-Passwörter: `DemoPasswort!2026`.

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
- Betreiber: `operator@local.test`
- Vereinsadmin: `verein-admin@local.test`
- Schießsportleitung: `schiesssportleitung@local.test`

## Wichtige Routen
<<<<<<< ours
<<<<<<< ours
=======

>>>>>>> theirs
=======

>>>>>>> theirs
- `/control/customers` Kundenübersicht
- `/control/customers/new` Wizard-Prototyp für Mehrspartenverein mit 620 Mitgliedern
- `/control/tenants/[tenantId]/configuration` Capability-Auflösung, Audit, Einladung
- `/control/tenants/[tenantId]/preview` sichere Vorschau ohne Impersonation
- `/app/tsv-vielfalt/onboarding` vorbereitetes Onboarding
- `/app/tsv-vielfalt/dashboard?scope=shooting|swimming|dance` dynamisches Dashboard
- `/app/tsv-vielfalt/features` alle Funktionen mit Gründen

## Befehle
<<<<<<< ours
<<<<<<< ours
`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm db:reset`, `pnpm format`.

## Annahmen und Einschränkungen
=======
=======
>>>>>>> theirs

`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm db:reset`, `pnpm format`.

## Annahmen und Einschränkungen

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
Fachregeln für Schützen-, Schwimm-, Tanz- und Jugendmodule sind ausdrücklich Demo-Regeln und fachlich/rechtlich zu validieren. Es gibt keine produktive KI, keine echte Zahlungsabwicklung, keine echte Support-Impersonation und keine rechtssicheren Spezialfachfunktionen. Row-Level Security ist als spätere Defense-in-Depth-Maßnahme dokumentiert; aktuell erzwingt die Anwendung Tenant-Kontext und Repositories.

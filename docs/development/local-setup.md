# Lokales Setup

## Initiales Deployment mit Docker Compose

Voraussetzungen:

- Docker Desktop ist gestartet.
- Die Ports `3000`, `5432`, `8025` und `1025` sind lokal frei.
- Es werden keine produktiven Secrets benötigt; die Werte in `.env.example` sind ausschließlich für lokale Entwicklung gedacht.

Schritte aus einem frischen Clone:

```bash
cp .env.example .env
```

```bash
docker compose up --build
```

Compose startet danach:

1. `db`: PostgreSQL 16 mit persistentem Volume `postgres-data`.
2. `mailpit`: lokale Mailbox unter http://localhost:8025.
3. `migrate`: wechselt mit `pnpm --dir packages/db run ...` in das DB-Paket, generiert den Prisma Client mit Runtime-`DATABASE_URL`, führt Migration/Schema-Sync aus und legt idempotente Seeds an.
4. `web`: generiert den Prisma Client ebenfalls mit `pnpm --dir packages/db run prisma:generate` beim Start und startet die Next.js-App unter http://localhost:3000.

Wichtige Einstiegsrouten:

- Betreiber-Control-Plane: http://localhost:3000/control/customers
- Login: http://localhost:3000/login
- Demo-Tenant: http://localhost:3000/app/tsv-vielfalt/dashboard
- Mailpit: http://localhost:8025

Demo-Login:

- `operator@local.test` / `DemoPasswort!2026`
- `verein-admin@local.test` / `DemoPasswort!2026`
- `schiesssportleitung@local.test` / `DemoPasswort!2026`

## Häufige Docker-Befehle

Logs verfolgen:

```bash
docker compose logs -f web migrate db mailpit
```

Container stoppen, Datenbankdaten behalten:

```bash
docker compose down
```

Container stoppen und lokale Demo-Datenbank löschen:

```bash
docker compose down -v
```

Nach Änderungen am Dockerfile oder an Abhängigkeiten neu bauen. Wenn vorher ein anonymer `node_modules`-Volume mit einem defekten Prisma-Client entstanden ist, lösche die Container/Volumes einmalig mit `docker compose down -v` und baue danach neu:

```bash
docker compose build --no-cache web migrate
```

## Lokale Entwicklung ohne Docker

```bash
cp .env.example .env
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

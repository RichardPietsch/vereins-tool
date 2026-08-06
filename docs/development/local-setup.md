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
3. `migrate`: wechselt mit `pnpm --dir packages/db run ...` in das DB-Paket, validiert das Prisma-Schema, generiert den Prisma Client mit Runtime-`DATABASE_URL`, synchronisiert im Prototyp das Schema per `prisma db push` und legt idempotente Seeds an.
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

Nach Änderungen am Dockerfile oder an Abhängigkeiten neu bauen. Der Web-Container bindet den Quellcode für Hot Reload nach `/app` ein. Damit dieser Bind-Mount nicht die von pnpm im Image angelegten Workspace-Abhängigkeiten verdeckt, bewahrt Compose die `node_modules`-Verzeichnisse des Root-Workspaces sowie aller Workspace-Pakete in eigenen Volumes auf.

Wenn vorher ein anonymer oder unvollständiger `node_modules`-Volume entstanden ist, äußert sich das beispielsweise als `sh: prisma: not found` oder `Local package.json exists, but node_modules missing`. Lösche die Container und Volumes dann einmalig und baue die Images neu:

```bash
docker compose build --no-cache web migrate
```

Danach den vollständigen Stack mit frisch erzeugten Containern starten:

```bash
docker compose up --force-recreate
```

Der frühere Fehler `P1012: This line is invalid` entstand durch Ein-Zeilen-Blöcke im Prisma-Schema. Prisma erwartet die Eigenschaften von `datasource`, Enums und Models als einzelne Schemazeilen. Das Schema ist nun im regulären Prisma-Format aufgebaut; `migrate` prüft es vor der Client-Generierung explizit. Bei einem Checkout, der noch den alten Fehler zeigt, zuerst sicherstellen, dass die aktuelle Version von `packages/db/prisma/schema.prisma` vorliegt, und anschließend den No-Cache-Neubau ausführen.

Der Prototyp enthält noch keine eingecheckte initiale SQL-Migration. Deshalb verwendet `pnpm db:migrate` derzeit bewusst `prisma db push`: Ein leeres PostgreSQL erhält damit vor dem Seed garantiert alle Tabellen. `prisma migrate deploy` allein meldet ohne vorhandene Migrationsdateien Erfolg, erzeugt aber keine Tabellen und führte zuvor beim Seed zum Fehler `P2021`. Vor einem produktiven Deployment wird aus dem stabilisierten Schema eine initiale, geprüfte SQL-Migration erzeugt und `db:migrate` auf `prisma migrate deploy` umgestellt.

## Lokale Entwicklung ohne Docker

```bash
cp .env.example .env
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

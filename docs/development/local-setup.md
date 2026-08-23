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
3. Das gemeinsame Anwendungsimage installiert die exakt im Lockfile festgehaltenen Abhängigkeiten, generiert den Prisma Client und baut Next.js.
4. `migrate`: validiert das Prisma-Schema, synchronisiert es im Prototyp per `prisma db push` und legt idempotente Seeds an.
5. `web`: startet nach erfolgreichem Abschluss von `migrate` den bereits gebauten Next.js-Server unter http://localhost:3000. Zur Laufzeit wird kein Prisma CLI mehr ausgeführt.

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

Der Web-Container läuft vollständig aus dem gebauten Image. Es gibt bewusst keinen Quellcode- oder `node_modules`-Bind-Mount, der paketlokale pnpm-Abhängigkeiten verdecken könnte.

Nach Quellcode-, Dockerfile- oder Abhängigkeitsänderungen die Images neu bauen. Wenn ein älterer Checkout Dependency-Volumes angelegt hat, lösche diese einmalig mit `docker compose down -v` und baue danach neu:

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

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
<<<<<<< ours
<<<<<<< ours
3. `migrate`: wechselt mit `pnpm --dir packages/db run ...` in das DB-Paket, validiert das Prisma-Schema, generiert den Prisma Client mit Runtime-`DATABASE_URL`, synchronisiert im Prototyp das Schema per `prisma db push` und legt idempotente Seeds an.
4. `web`: generiert den Prisma Client ebenfalls mit `pnpm --dir packages/db run prisma:generate` beim Start und startet die Next.js-App unter http://localhost:3000.
=======
3. Das gemeinsame Anwendungsimage generiert den Prisma Client und baut Next.js bereits während `docker compose build`. Fehlende Workspace-Binaries oder TypeScript-/Next.js-Buildfehler brechen damit reproduzierbar den Image-Build ab.
4. `migrate`: validiert das Prisma-Schema, synchronisiert es im Prototyp per `prisma db push` und legt idempotente Seeds an.
5. `web`: startet erst nach erfolgreichem Abschluss von `migrate` den gebauten Next.js-Produktionsserver unter http://localhost:3000. Zur Laufzeit wird kein Prisma CLI mehr benötigt.
>>>>>>> theirs
=======
3. Das gemeinsame Anwendungsimage generiert den Prisma Client und baut Next.js bereits während `docker compose build`. Fehlende Workspace-Binaries oder TypeScript-/Next.js-Buildfehler brechen damit reproduzierbar den Image-Build ab.
4. `migrate`: validiert das Prisma-Schema, synchronisiert es im Prototyp per `prisma db push` und legt idempotente Seeds an.
5. `web`: startet erst nach erfolgreichem Abschluss von `migrate` den gebauten Next.js-Produktionsserver unter http://localhost:3000. Zur Laufzeit wird kein Prisma CLI mehr benötigt.
>>>>>>> theirs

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

<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
Nach Änderungen am Dockerfile oder an Abhängigkeiten neu bauen. Wenn vorher ein anonymer `node_modules`-Volume mit einem defekten Prisma-Client entstanden ist, lösche die Container/Volumes einmalig mit `docker compose down -v` und baue danach neu:
=======
Der Standard-Compose-Stack startet den Web-Container vollständig aus dem gebauten Image. Er bindet den Host-Quellcode bewusst nicht nach `/app` ein: Ein solcher Bind-Mount verdeckt bei pnpm-Workspaces die paketlokalen `node_modules`-Verzeichnisse aus dem Image und führte dazu, dass der Web-Container `prisma` und anschließend weitere Workspace-Binaries nicht finden konnte.

Nach Quellcode-, Dockerfile- oder Abhängigkeitsänderungen die Images neu bauen. Wenn ein älterer Checkout bereits anonyme oder benannte Dependency-Volumes angelegt hat, äußert sich das beispielsweise als `sh: prisma: not found` oder `Local package.json exists, but node_modules missing`. Lösche diese Container und Volumes einmalig und baue die Images neu:
>>>>>>> theirs
=======
Der Standard-Compose-Stack startet den Web-Container vollständig aus dem gebauten Image. Er bindet den Host-Quellcode bewusst nicht nach `/app` ein: Ein solcher Bind-Mount verdeckt bei pnpm-Workspaces die paketlokalen `node_modules`-Verzeichnisse aus dem Image und führte dazu, dass der Web-Container `prisma` und anschließend weitere Workspace-Binaries nicht finden konnte.

Nach Quellcode-, Dockerfile- oder Abhängigkeitsänderungen die Images neu bauen. Wenn ein älterer Checkout bereits anonyme oder benannte Dependency-Volumes angelegt hat, äußert sich das beispielsweise als `sh: prisma: not found` oder `Local package.json exists, but node_modules missing`. Lösche diese Container und Volumes einmalig und baue die Images neu:
>>>>>>> theirs
=======
Der Standard-Compose-Stack startet den Web-Container vollständig aus dem gebauten Image. Er bindet den Host-Quellcode bewusst nicht nach `/app` ein: Ein solcher Bind-Mount verdeckt bei pnpm-Workspaces die paketlokalen `node_modules`-Verzeichnisse aus dem Image und führte dazu, dass der Web-Container `prisma` und anschließend weitere Workspace-Binaries nicht finden konnte.

Nach Quellcode-, Dockerfile- oder Abhängigkeitsänderungen die Images neu bauen. Wenn ein älterer Checkout bereits anonyme oder benannte Dependency-Volumes angelegt hat, äußert sich das beispielsweise als `sh: prisma: not found` oder `Local package.json exists, but node_modules missing`. Lösche diese Container und Volumes einmalig und baue die Images neu:
>>>>>>> theirs
=======
Der Standard-Compose-Stack startet den Web-Container vollständig aus dem gebauten Image. Er bindet den Host-Quellcode bewusst nicht nach `/app` ein: Ein solcher Bind-Mount verdeckt bei pnpm-Workspaces die paketlokalen `node_modules`-Verzeichnisse aus dem Image und führte dazu, dass der Web-Container `prisma` und anschließend weitere Workspace-Binaries nicht finden konnte.

Nach Quellcode-, Dockerfile- oder Abhängigkeitsänderungen die Images neu bauen. Wenn ein älterer Checkout bereits anonyme oder benannte Dependency-Volumes angelegt hat, äußert sich das beispielsweise als `sh: prisma: not found` oder `Local package.json exists, but node_modules missing`. Lösche diese Container und Volumes einmalig und baue die Images neu:
>>>>>>> theirs

```bash
docker compose build --no-cache web migrate
```

Danach den vollständigen Stack mit frisch erzeugten Containern starten:

```bash
docker compose up --force-recreate
```

<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
=======
=======
>>>>>>> theirs
=======
=======
>>>>>>> theirs
Status und Healthchecks prüfen:

```bash
docker compose ps
docker compose logs --no-color migrate web
```

Erwartet werden ein mit Exit-Code `0` abgeschlossener `migrate`-Container sowie ein als `healthy` markierter `web`-Container. Der Web-Healthcheck ruft die öffentliche Startseite auf.

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
Für schnelles Hot Reload ohne Image-Neubau steht die lokale Entwicklung mit `pnpm dev` zur Verfügung; PostgreSQL und Mailpit können dabei weiterhin separat über Compose gestartet werden:

```bash
docker compose up -d db mailpit
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

<<<<<<< ours
<<<<<<< ours
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
=======
>>>>>>> theirs
=======
>>>>>>> theirs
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

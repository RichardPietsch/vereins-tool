# Projektstand des vertikalen Prototyps

Stand: 23. August 2026

## Was aktuell demonstriert wird

- Ein pnpm-Workspace mit Next.js-Anwendung sowie getrennten Domain-, DB-, UI- und Konfigurationspaketen.
- Eine Betreiberoberfläche für Demo-Kunden, Kundenanlage, Tenant-Konfiguration, Vorschau und Einladung.
- Eine Tenant-Oberfläche für Onboarding, capability-basiertes Dashboard und Funktionsübersicht.
- Ein typisierter Capability-Katalog mit deterministischer, begründeter Auflösung.
- Ein gemeinsames PostgreSQL-Schema mit Tenant-IDs, lokalen Demo-Benutzern, Audit-Ereignissen und Outbox-Vorbereitung.
- Ein lokaler Docker-Compose-Ablauf mit PostgreSQL, Mailpit, einmaligem Schema-/Seed-Job und gebautem Webserver.

## Behobene Startprobleme

Die vorherigen Fassungen hatten vier aufeinanderfolgende Fehlerursachen:

1. Das Prisma-Schema verwendete ungültige Ein-Zeilen-Blöcke und scheiterte mit `P1012`.
2. Ohne eingecheckte Baseline-Migration legte `prisma migrate deploy` keine Tabellen an; der Seed scheiterte mit `P2021`.
3. Ein Quellcode-Bind-Mount verdeckte die von pnpm im Image angelegten paketlokalen `node_modules`.
4. Der Web-Container versuchte den Prisma Client unnötig erneut zur Laufzeit zu generieren und war dadurch von einem Prisma-CLI-Binary im gestarteten Container abhängig.

Der aktuelle Startpfad generiert Prisma und baut Next.js deshalb im Image. Compose startet dieses unveränderte Image ohne Quellcode- oder Dependency-Mount. Der Webserver benötigt zur Laufzeit nur den bereits generierten Client. Das Image prüft zusätzlich, dass Prisma und Next.js nach der Installation als paketlokale Binaries existieren.

## Bewusste Einschränkungen

- Die drei angeforderten Produktquelldokumente unter `docs/product/` fehlen weiterhin. Terminologie und Demo-Regeln basieren daher ausschließlich auf dem Initialauftrag.
- Das UI ist ein klickbarer vertikaler Prototyp, kein vollständiges Produkt. Fachmodule zeigen Demo-Daten und keine rechtlich validierten Spezialfunktionen.
- Die Kundenanlage ist noch kein vollwertiger achtstufiger Wizard und noch nicht als vollständig idempotenter Provisionierungs-Workflow gekapselt.
- Das Schema wird lokal vorübergehend mit `prisma db push` synchronisiert. Vor Produktion ist eine geprüfte Baseline-Migration erforderlich.
- Die vorhandenen Playwright-Tests sind nur Smoke-Tests und decken die im Initialauftrag geforderten Betreiber-, Tenant- und Sicherheitsabläufe noch nicht vollständig ab.
- Die Paketversionen sind in den Manifesten auf Haupt-/Minor-Versionen begrenzt, aber es fehlt noch eine eingecheckte `pnpm-lock.yaml`. CI mit `--frozen-lockfile` ist daher derzeit nicht reproduzierbar und muss als nächster Tooling-Schritt korrigiert werden.
- Betreiberseiten sind über das Control-Layout geschützt; die wichtigsten schreibenden Server Actions prüfen Betreiber- oder Tenant-Kontext serverseitig. Eine vollständige Repository-Schicht für jeden tenantbezogenen Zugriff ist noch nicht umgesetzt.

## Empfohlene nächste Schritte

1. Eine `pnpm-lock.yaml` in einer Umgebung mit Registry-Zugriff erzeugen und alle Checks mit Frozen Lockfile ausführen.
2. Eine initiale Prisma-Migration erzeugen, prüfen und `db:migrate` auf ausschließlich `prisma migrate deploy` umstellen.
3. Kunden-/Tenant-Provisionierung in eine transaktionale Domain-Service-Schnittstelle verschieben.
4. Cross-Tenant-Integrationstests und die vollständigen Playwright-Journeys ergänzen.
5. Produktquelldokumente ergänzen und Demo-Regeln fachlich validieren.
6. Erst danach ein produktionsnahes, minimiertes Multi-Stage-Image und Secret-Management ergänzen.

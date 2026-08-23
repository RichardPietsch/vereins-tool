# ADR 0003-configuration-and-capability-model

## Status
<<<<<<< ours
<<<<<<< ours
Akzeptiert für den Initialprototyp.

## Entscheidung
Wir bauen einen modularen Monolithen mit gemeinsamer PostgreSQL-Datenbank, explizitem Tenant-Kontext, Auth.js Credentials für lokale Entwicklung und einem erklärbaren Capability-Modell. PostgreSQL Row-Level Security wird noch nicht aktiviert, sondern als spätere Defense-in-Depth-Maßnahme bewertet, weil Prisma-Integration und Testbarkeit zunächst transparent bleiben müssen. Supportzugriff wird nicht als Impersonation implementiert; später nur zeitlich begrenzt, auditierbar und mit menschlicher Freigabe.

## Konsequenzen
=======
=======
>>>>>>> theirs

Akzeptiert für den Initialprototyp.

## Entscheidung

Wir bauen einen modularen Monolithen mit gemeinsamer PostgreSQL-Datenbank, explizitem Tenant-Kontext, Auth.js Credentials für lokale Entwicklung und einem erklärbaren Capability-Modell. PostgreSQL Row-Level Security wird noch nicht aktiviert, sondern als spätere Defense-in-Depth-Maßnahme bewertet, weil Prisma-Integration und Testbarkeit zunächst transparent bleiben müssen. Supportzugriff wird nicht als Impersonation implementiert; später nur zeitlich begrenzt, auditierbar und mit menschlicher Freigabe.

## Konsequenzen

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
Ein deploybares System, klare Modulgrenzen, schnelle lokale Ausführbarkeit und nachvollziehbare Konfigurationsentscheidungen. Fachmodule bleiben austauschbar und später extrahierbar.

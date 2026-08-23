# Implementierungsplan
<<<<<<< ours
<<<<<<< ours
=======

>>>>>>> theirs
=======

>>>>>>> theirs
1. Leeres Repository analysieren und fehlende Produktdokumente dokumentieren.
2. pnpm-Workspace mit Next.js-Webapp, Domain-, DB-, UI- und Config-Paketen anlegen.
3. Docker Compose mit PostgreSQL, Migration, Web und Mailpit bereitstellen.
4. Prisma-Modell für Kunden, Tenants, Organisation, Rollen, Capabilities, Onboarding, Audit und Outbox erstellen.
5. Seed-Daten idempotent mit Demo-Tenants und lokalen Benutzern anlegen.
6. Capability-Katalog, Resolver, Templates, Status- und Policy-Logik in `packages/domain` kapseln.
7. Control-Plane, Tenant-Plane, Einladung, Onboarding und dynamisches Dashboard als vertikalen Prototyp implementieren.
8. Unit-, Integrations-/Policy- und E2E-Smoke-Tests sowie CI ergänzen.

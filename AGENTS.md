# AGENTS.md
<<<<<<< ours
<<<<<<< ours
=======

>>>>>>> theirs
=======

>>>>>>> theirs
- Vor Änderungen bestehende Architektur- und Produktdokumente lesen.
- Multi-Tenant-Grenzen niemals umgehen; keine ungescopten tenantbezogenen Datenbankabfragen.
- Domänenlogik nicht in UI-Komponenten ablegen; `packages/domain` darf nicht von Next.js abhängen.
- Keine neue Infrastruktur und keine Microservices ohne dokumentierte Architekturentscheidung.
- Neue Capabilities über den Capability-Katalog registrieren.
- Sicherheitsrelevante Funktionen testen; Migrationen und Seeds idempotent halten.
- Benutzertexte auf Deutsch, technische Bezeichner auf Englisch.
- Nach jeder Aufgabe Lint, Typecheck und relevante Tests ausführen.
- Keine produktiven Secrets committen.
- Keine Rechts-, Steuer- oder Compliance-Regeln als gesicherte Wahrheit erfinden; Demo-Regeln kennzeichnen.

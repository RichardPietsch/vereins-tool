# Aktueller Funktionsumfang

Stand: 23. August 2026

## Reifegrad

Die Anwendung ist ein lokal ausführbarer vertikaler Prototyp. Sie demonstriert Architektur, Rollen, Mandantentrennung, Provisionierung, Konfiguration und Onboarding mit persistierten Demo-Daten. Sie ist weder ein produktionsreifes SaaS-Angebot noch bereits eine vollständige Vereinsverwaltung.

## Einstieg und Anmeldung

- Die öffentliche Startseite bietet getrennte Einstiege für Betreiber- und Vereins-Demo.
- Nach Anmeldung zeigt die Startseite nur Arbeitsbereiche, die zur Rolle passen.
- Betreiber werden beim direkten Aufruf einer Tenant-Route in eine sichere Vorschau umgeleitet; sie erhalten keine Vereinsmitgliedschaft und keinen Tenant-Kontext.
- Vereinskonten gelangen zu den ihnen zugeordneten Tenants.
- Ungültige oder nicht freigegebene Seiten liefern eine deutsche 404-Seite, ohne die Existenz fremder Tenant-Daten zu bestätigen.
- Auth.js verwendet für die lokale Demo Credentials und JWT-Sessions. Redirect-Ziele werden gegen externe oder missgebildete URLs abgesichert.

## Betreiber-Control-Plane

Unter `/control` kann ein berechtigtes Betreiberkonto:

- alle Demo-Kunden mit Nummer, Tenant-Status, Profil, Größe, Paket, Onboarding-Fortschritt und Modulanzahl sehen;
- Kunden nach Kundenname, Kundennummer oder Vereinsname suchen;
- Kundendetails, Kontakte, Abonnements und zugehörige Tenants öffnen;
- über ein serverseitig validiertes Formular einen Premium-Mehrspartenverein anlegen;
- dabei Kunde, Kontakt, Subscription, Entitlements, Tenant, Organisationsbaum, Capabilities, Onboarding-Plan und Audit Events atomar in einer Transaktion erzeugen;
- Vereinsprofil, Organisationsstruktur, die begründete Capability-Auflösung und jüngste Audit Events prüfen;
- eine aus Capabilities erzeugte Vereinsansicht sicher ansehen, ohne einen Vereinsbenutzer zu impersonieren;
- eine Demo-Einladung mit zufälligem Token über Mailpit senden und Tenant-/Einladungsstatus sowie Audit aktualisieren.

Die dargestellten acht Wizard-Schritte sind noch keine acht separat gespeicherten Seiten. Profil, Sparten, Vorlage und Paketausstattung sind derzeit auf den Mehrsparten-Demofall festgelegt.

## Vereins-/Tenant-Plane

Unter `/app/[tenantSlug]` kann ein autorisiertes Vereinsmitglied:

- den vorbereiteten Onboarding-Plan und seine Aufgaben sehen;
- als `TENANT_ADMIN` offene zentrale Aufgaben abschließen;
- als `SECTION_LEAD` zentrale Onboarding-Aufgaben nur lesen;
- ein Dashboard sehen, dessen Widgets aus aktiven Capabilities und Rolle bestimmt werden;
- zwischen zentralem, Schützen-, Schwimm- und Tanzkontext wechseln;
- alle gespeicherten Capability-Entscheidungen samt Status, Quelle und Begründung prüfen;
- deterministische Demo-Hinweise eines lokalen Mock-Assistenten sehen.

Ein Benutzer ohne Mitgliedschaft im angefragten Tenant erhält weiterhin 404. Ein Vereinsadmin des TSV Vielfalt kann daher nicht auf SV Adlerblick zugreifen.

## Capability- und Konfigurationskern

Der Katalog in `packages/domain` registriert 16 Capabilities:

- Kern: Mitglieder, Rollen, Aufgaben, Kalender, Dokumente, Kommunikation und Assistent;
- fachübergreifend: Veranstaltungen, Qualifikationen, FörderRadar und Training;
- exemplarisch: Schießstand-Check-in, digitales Schießbuch, Schwimmabzeichen, Tanzgruppen und Jugend-Schutzworkflow.

Die Auflösung berücksichtigt:

- Paket-Entitlements;
- versionierte Konfigurationsvorlagen;
- Betreiber-Vorkonfiguration und -Sperren;
- spätere Vereinsaktivierungen;
- Profil-Empfehlungen;
- Capability-Abhängigkeiten;
- Änderbarkeit durch den Verein.

Jede Entscheidung liefert Status, Quelle und verständliche Begründung. Abhängige Capabilities werden nur aktiviert, wenn ihre Abhängigkeiten selbst wirksam aktiv und berechtigt sind. Drei Demo-Vorlagen decken kleinen Kulturverein, Schützenverein und Mehrsparten-Sportverein ab.

## Persistenz und Demo-Daten

PostgreSQL und Prisma modellieren unter anderem:

- Benutzer, Betreiber- und Tenant-Mitgliedschaften;
- Kunden, Kontakte, Abonnements und Entitlements;
- Tenants, Profile, Organisationsbäume und Affiliations;
- Personen, Mitgliedschaften, Rollendefinitionen, Zuweisungen und Delegationen;
- Capabilities, Vorlagen, Overrides und Snapshots;
- Onboarding, Einladungen, Audit und Outbox.

Nicht jedes modellierte Objekt wird bereits durch eine UI verwendet. Der idempotente Seed stellt vier Vereinstypen und drei Demo-Benutzer bereit. Demo-Regeln bleiben ausdrücklich fachlich und rechtlich unvalidiert.

## Qualität und lokaler Betrieb

- Docker Compose startet PostgreSQL 16, Mailpit, einen einmaligen Schema-/Seed-Job und die gebaute Next.js-Anwendung.
- Das Image wird reproduzierbar aus dem pnpm-Lockfile gebaut und verwendet Node.js 22/pnpm 9.
- TypeScript läuft strict; ESLint, Prettier, Vitest und Playwright sind eingerichtet.
- Unit-/Policy-Tests prüfen Redirect-Sicherheit, Rollenregeln, Capability-Auflösung, Statusübergänge und Fortschritt.
- E2E-Tests prüfen öffentliche Seiten, Login, geschützte Betreiberseiten, Demo-Einstieg, Betreiber-Vorschau, Kundensuche, Cross-Tenant-Sperre und eingeschränkte Spartenleitung.

## Bewusste Grenzen

Heute noch nicht vorhanden sind insbesondere:

- produktive Registrierung, Passwort-Reset, MFA, SSO/OIDC und Einladungseinlösung;
- ein gespeicherter achtstufiger Wizard mit Entwurf, Rücksprung und Wiederaufnahme;
- echte Mitgliederverwaltung, Importe, Beiträge, Rechnungen oder Zahlungen;
- operative Aufgaben-, Kalender-, Dokument- und Kommunikationsfunktionen;
- editierbare Rollen und belastbare Organisationsunit-Scopes für Spartenleitungen;
- fachlich implementierte Sport-, Schützen-, Schwimm-, Tanz-, Jugend- oder Förderprozesse;
- produktive KI, semantische Suche oder automatisierte Entscheidungen;
- initiale SQL-Migrationen, PostgreSQL RLS, Backups, Monitoring, Rate Limits und produktives Secret-Management;
- vollständige Fehler-/Erfolgsmeldungen für alle Server Actions;
- fachlich bestätigte Personas, User Stories, Prototype Flows und Abnahmekriterien.

# Entwicklungsroadmap

Stand: 23. August 2026

## Leitlinien

Die Roadmap priorisiert zuerst Tenant-Sicherheit, Datenintegrität und einen vollständigen Kernprozess. Neue Fachmodule werden erst begonnen, wenn ihr Scope, ihre Rollen und ihre fachlichen Regeln dokumentiert sind. Jede Etappe endet mit Lint, Formatprüfung, Typecheck, Unit-/Integrations- und relevanten E2E-Tests.

## Etappe 0 – Stabilisierung des vertikalen Prototyps

Status: in dieser Änderung umgesetzt.

- Rollenabhängige Startseite und Demo-Logins statt eines rollenfremden Tenant-Links.
- Sichere Umleitung von Betreiberkonten aus `/app/[tenantSlug]` in `/control/tenants/[tenantId]/preview`, ohne Tenant-Zugriff oder Impersonation.
- Deutsche 404-Behandlung und korrekte Not-found-Antworten für ungültige Kunden-/Tenant-IDs.
- Funktionierende Kundensuche statt eines wirkungslosen Demo-Felds.
- Korrekte transitive Capability-Abhängigkeiten bei fehlenden Entitlements oder Betreiber-Sperren.
- E2E-Regressionstests für Vereins-Demo, Betreiber-Vorschau und Suche.
- Dokumentierter Scope, Ist-Umfang und nächste Etappen.

Abnahme: Betreiberwechsel endet in der sicheren Vorschau, Tenant-Mitglieder bleiben tenantbegrenzt, alle Qualitätsprüfungen sind grün.

## Etappe 1 – Produkt- und Sicherheitsfundament

Priorität: P0, vor neuen operativen Modulen.

1. Personas, User Stories, Rollenmatrix und die zentralen Prototype Flows gemeinsam mit fachlichen Stakeholdern erstellen.
2. Organisationsunit-Scope für Spartenleitungen verbindlich modellieren und in jeder Query, Action und jedem Widget erzwingen.
3. Tenantbezogene Datenzugriffe hinter kleine, getestete Repository-/Service-Schnittstellen mit obligatorischem `tenantId` legen.
4. Eine geprüfte Prisma-Baseline-Migration einchecken; `db push` aus dem normalen Startpfad entfernen und Migrationen in CI testen.
5. Demo-Seeds von Entwicklungs-/Test-Fixtures trennen und sicherstellen, dass wiederholtes Seeding keine fortgeschrittenen Workflowzustände überschreibt.
6. Einheitliche Action-Ergebnisse, Formularfehler, Erfolgsmeldungen, Logging und Korrelations-IDs einführen.
7. RLS als Defense-in-Depth mit einem kleinen Spike bewerten und die Entscheidung als ADR dokumentieren.

Abnahme: Jede tenantbezogene Query besitzt nachweisbaren Tenant-/Scope-Kontext; eine leere Datenbank entsteht ausschließlich über versionierte Migrationen; negative Autorisierungstests decken Betreiber-, Tenant- und Spartengrenzen ab.

## Etappe 2 – Vollwertige Kunden- und Tenant-Provisionierung

Priorität: P0/P1.

1. Den achtstufigen Wizard als gespeicherten `DRAFT` mit Schrittvalidierung, Rücksprung, Abbruch und Wiederaufnahme implementieren.
2. Profile, Sparten, Vorlage, Paket, Entitlements, Overrides und Kontakt tatsächlich editierbar machen.
3. Vor dem Anlegen eine verständliche Differenzvorschau der resultierenden Organisation und Capabilities anzeigen.
4. Provisionierung als idempotenten Domain-Service mit Configuration Snapshot, Audit und Outbox kapseln.
5. Statusübergänge ausschließlich über die vorhandene Zustandsmaschine erlauben.
6. Einladungen mit Ablauf, erneuter Zustellung, Widerruf, Annahme und erstmaliger Kontoeinrichtung umsetzen.
7. Onboarding-Fortschritt, Blocker, Verantwortliche und Aktivierungskriterien vollständig abbilden.

Abnahme: Ein Betreiber kann mindestens drei unterschiedliche Vereinstypen ohne Codeänderung anlegen, einen Entwurf fortsetzen, die Auflösung erklären und einen Verein sicher bis `ACTIVE` führen.

## Etappe 3 – Erster produktnaher Vereins-Kernprozess

Priorität: P1. Empfehlung: Mitgliederaufnahme und -import als erster vertikaler Slice.

1. Mitgliederliste, Detailansicht, Aufnahme, Änderung, Austritt und revisionsfähige Statushistorie.
2. CSV-Import mit Vorschau, Mapping, Validierung, Duplikaterkennung, Teilfehlerbericht und wiederholbarem Importjob.
3. Rollen-/Berechtigungszuweisung auf Tenant- und Organisationseinheitsebene.
4. Datenschutzkonzept für personenbezogene Daten, Löschung/Sperrung, Export und Aufbewahrungsfristen fachlich festlegen.
5. Aufgaben und Kalender als zweiter Slice an Mitglieder, Rollen und Onboarding anbinden.

Abnahme: Vereinsadmin und Spartenleitung bearbeiten ausschließlich Daten ihres erlaubten Scopes; Import und Änderungen sind auditierbar; Cross-Tenant- und Cross-Section-Tests laufen gegen reale Datensätze.

## Etappe 4 – Capability-Self-Service und Plattformbetrieb

Priorität: P1/P2.

- Betreiber-UI für Pakete, Entitlements, Vorlagenversionen und Overrides.
- Vereins-UI für freigegebene `clubEditable`-Capabilities.
- Erklärbare Auswirkungsanalyse vor Änderungen, Snapshot, Rollback und Audit-Diff.
- Hintergrundverarbeitung der Outbox mit Retry, Dead-Letter-Strategie und idempotenten Handlern innerhalb des modularen Monolithen.
- Benachrichtigungspräferenzen und Mail-Templates.

Abnahme: Jede Konfigurationsänderung ist berechtigt, erklärbar, versioniert, wiederholbar und rückrollbar.

## Etappe 5 – Kernmodule und Fachmodule inkrementell

Priorität: abhängig von validierten Nutzerproblemen.

Mögliche Reihenfolge:

1. Dokumente und Kommunikation.
2. Veranstaltungen und Qualifikationen.
3. Training und Spartenorganisation.
4. Schießstand-Check-in und Schießbuch ausschließlich nach rechtlicher/fachlicher Validierung.
5. Schwimmabzeichen und Tanzgruppen.
6. Jugend-Schutzworkflow mit expliziten menschlichen Freigaben.
7. FörderRadar zunächst als kuratierte, als Hinweis gekennzeichnete Datenquelle.

Jedes Modul wird über den Capability-Katalog registriert, bleibt tenant-/scope-begrenzt und erhält eigene Domain-Tests. Demo-Regeln dürfen nicht stillschweigend zu produktiven Regeln werden.

## Etappe 6 – Produktionsreife und Pilotbetrieb

Priorität: vor realen Vereinsdaten.

- Produktive Identität mit verifizierten E-Mails, MFA und optional OIDC/SSO.
- Secret-Management, TLS, Security Header, CSRF-/Rate-Limit-Prüfung und Dependency-/Container-Scanning.
- Backups, Restore-Tests, Monitoring, strukturierte Logs, Tracing, Alarmierung und Betriebsrunbooks.
- Datenschutz-Folgenabschätzung je nach realem Scope, AV-Verträge, Datenexport und Löschkonzept; rechtliche Prüfung durch qualifizierte Stellen.
- Performance-, Barrierefreiheits-, Browser- und Wiederherstellungstests.
- Gestaffelter Pilot mit wenigen Vereinen, Telemetrie nur nach dokumentierter Rechtsgrundlage und klaren Erfolgskriterien.

Abnahme: Security-/Datenschutz-Review, Restore-Test und Pilot-Readiness-Check sind dokumentiert; keine Demo-Credentials oder Demo-Regeln befinden sich im Produktivpfad.

## Empfohlener nächster Slice

Unmittelbar nach Etappe 0 sollte Etappe 1 begonnen und parallel der achtstufige Wizard fachlich spezifiziert werden. Der beste anschließend sichtbare Produktfortschritt ist ein vollständiger Mitgliederimport-Slice. Er zwingt das System, Tenant- und Spartenscope, Validierung, Audit, Fehlerbehandlung und reale Datenansichten gemeinsam sauber zu lösen und schafft damit ein belastbares Muster für alle späteren Module.

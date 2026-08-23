# Scope-Bewertung

Stand: 23. August 2026

## Quellenlage

Der Wortlaut des ganz ursprünglichen Prompts ist weder im Git-Verlauf noch in einer Produktdatei gespeichert. Bereits der erste fachliche Commit `e18d4ed` hält fest, dass die erwarteten Quelldokumente `personas.md`, `user-stories.md` und `prototype-flows.md` im zuvor leeren Repository nicht vorhanden waren. Auch die öffentliche Repository-/PR-Ansicht liefert ohne gültige GitHub-Anmeldung keinen zusätzlichen Prompttext.

Die folgende Vergleichsbasis ist deshalb eine gekennzeichnete Rekonstruktion aus dem initialen Scaffold, seinem Implementierungsplan, Datenmodell, Capability-Katalog, den Demo-Seeds, Routen und E2E-Journeys. Sie ist belastbar für die technische Planung, ersetzt aber keine fachliche Freigabe durch Product Owner und spätere Nutzerinterviews.

## Rekonstruierter ursprünglicher Projektauftrag

Der Initialauftrag zielte erkennbar nicht auf eine bereits vollständige Vereinsverwaltung, sondern auf einen lokal lauffähigen vertikalen SaaS-Prototyp mit folgenden Produktideen:

1. Eine mandantenfähige Plattform als modularer Monolith mit klar getrennter Betreiber-Control-Plane und Vereins-/Tenant-Plane.
2. Eine Betreiber-Journey von Kundenanlage und Vereinsprofil über Organisationsstruktur, Vorlage, Entitlements und Capabilities bis zu Vorschau, Einladung und Onboarding.
3. Einen achtstufig gedachten Provisionierungs-Wizard für Kundendaten, Tenant, Profil, Sparten, Vorlage, Capabilities, Kontakt und Vorschau.
4. Ein erklärbares Capability-System aus Katalog, Paketberechtigung, Vorlage, Vereinsprofil, Betreiber-Override, Abhängigkeiten und späterer Vereinskonfiguration.
5. Rollenbasierte Vereinsoberflächen für Vereinsadministration und Spartenverantwortliche mit dynamischen Dashboards und sichtbaren Gründen für aktivierte, empfohlene oder blockierte Funktionen.
6. Plattformgrundlagen für Mitglieder, Rollen, Aufgaben, Kalender, Dokumente, Kommunikation, Veranstaltungen und Nachweise sowie exemplarische Schützen-, Schwimm-, Tanz-, Jugend- und Fördermodule.
7. Auditierbare, menschlich freigegebene kritische Schritte; keine unkontrollierte Support-Impersonation und keine als rechtssicher ausgegebenen Demo-Fachregeln.
8. Einen Mock-Assistenten ohne externe KI sowie vorbereitete Outbox-/Integrationspunkte.
9. Reproduzierbaren lokalen Betrieb mit Docker Compose, PostgreSQL, Mailpit, Demo-Daten und automatisierten Tests.

## Soll-Ist-Vergleich

| Themenfeld                     | Ursprüngliche Zielrichtung                                      | Stand heute                                                                                               | Bewertung                                                               |
| ------------------------------ | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Architektur                    | Modularer Monolith, getrennte Oberflächen                       | Workspace mit Web-, Domain-, DB-, UI- und Config-Paketen; Control- und Tenant-Routen getrennt             | Für den Prototyp erfüllt                                                |
| Mandantenfähigkeit             | Tenant-Kontext und rollenbasierter Zugriff                      | Tenant-Guards, serverseitige Action-Autorisierung und Cross-Tenant-E2E-Test vorhanden                     | Solide Basis, noch ohne RLS und vollständige Repository-Schicht         |
| Betreiber-Journey              | Kundenübersicht, Anlage, Konfiguration, Vorschau, Einladung     | Klickbar und mit echten DB-Schreibvorgängen; sichere Vorschau ohne Impersonation                          | Prototypisch erfüllt                                                    |
| Achtstufiger Wizard            | Geführte, validierte und abbrechbare Provisionierung            | Acht Schritte werden visualisiert, die Eingabe bleibt ein einzelnes Formular mit festem Mehrspartenprofil | Deutliche Lücke                                                         |
| Vereinsprofil und Organisation | Profil, Sparten und Organisationsbaum                           | Profil-JSON und Organization Units werden erzeugt und angezeigt                                           | Prototypisch erfüllt, noch nicht editierbar                             |
| Capability-Modell              | Erklärbare Auflösung aus mehreren Quellen                       | 16 registrierte Capabilities, drei Vorlagen, Entitlements, Overrides und Abhängigkeiten                   | Domänenkern vorhanden; Verwaltungs-UI und Snapshots fehlen              |
| Einladung und Onboarding       | Übergabe vom Betreiber an den Verein                            | Mailpit-Mail, Invitation-Datensatz, Statuswechsel, Plan und abschließbare Aufgaben                        | Demo-Flow vorhanden; Annahme, Ablauf, Wiederholung und Fehler-UX fehlen |
| Vereinsdashboard               | Rollen- und Spartenabhängige Arbeitsoberfläche                  | Dashboard, Scope-Umschaltung, Widget-Filterung, Funktionsübersicht und Mock-Hinweise                      | Klickbarer Prototyp, keine operativen Fachdaten                         |
| Kernverwaltung                 | Mitglieder, Rollen, Aufgaben, Termine, Dokumente, Kommunikation | Datenmodell-/Capability-Grundlage und leere Widgets                                                       | Noch nicht als Produktfunktion implementiert                            |
| Fachmodule                     | Sport, Schützen, Schwimmen, Tanz, Jugend, Förderung             | Katalogeinträge, Demo-Regeln und leere Widgets                                                            | Konzeptdemonstration, keine Fachmodule                                  |
| Audit und Integration          | Nachvollziehbare Änderungen, Outbox                             | Audit Events werden bei Provisionierung, Einladung und Onboarding geschrieben; Outbox nur modelliert      | Teilweise erfüllt                                                       |
| Lokaler Betrieb                | Ein Befehl, reproduzierbarer Stack                              | Lockfile, Multi-Stage-Build, PostgreSQL, Schema-/Seed-Job, Mailpit und Healthchecks                       | Erfüllt für lokale Entwicklung                                          |
| Produktionsreife               | Sichere Authentifizierung, Migrationen, Betriebskonzept         | Credentials-Demo, `db push`, lokale Secrets, kein RLS/Monitoring/Backup                                   | Bewusst nicht erreicht                                                  |
| Produktvalidierung             | Personas, Stories, Flows und validierte Fachregeln              | Ausgangsdokumente fehlen weiterhin; Demo-Regeln sind gekennzeichnet                                       | Vor weiterer Fachentwicklung zwingend nachzuholen                       |

## Kernaussage

Das Projekt erfüllt den rekonstruierten Auftrag als technischer, vertikaler Prototyp überraschend weit: Architektur, lokale Laufzeit, Tenant-Guards, Capability-Auflösung und die beiden Oberflächen sind real vorhanden. Es ist jedoch noch keine vollständige Vereinsverwaltungssoftware. Die aktuell sichtbaren Mitglieder-, Kalender-, Dokument-, Kommunikations- und Fachmodule sind Capability-gesteuerte Vorschauen ohne operative Daten oder Arbeitsprozesse.

Die nächste sinnvolle Investition ist daher nicht das ungeordnete Hinzufügen weiterer Widgets. Zuerst müssen Produktquellen, Tenant-/Spartenscope, Provisionierungsworkflow, Migrationsbasis und Fehlerbehandlung stabilisiert werden. Danach sollte ein vollständiger Kernprozess – empfohlen Mitgliederaufnahme und -import – Ende zu Ende produktionsnah umgesetzt werden.

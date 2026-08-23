# provisioning

Die Plattform ist ein modularer Monolith mit zwei Oberflächen: Betreiber-Control-Plane und Tenant-Plane. Tenant-Daten besitzen `tenantId`; serverseitige Guards ermitteln Tenant-Kontext aus Session, Route und Mitgliedschaft. Betreiber sehen standardmäßig Metadaten, keine Vereinsinhalte. Capabilities werden deterministisch aus Profil, Entitlements, Vorlage und Overrides aufgelöst. Kritische Änderungen erzeugen Audit Events und vorbereitete Outbox Events. Demo-Regeln sind fachlich zu validieren.

## Datenbank-Provisionierung im Prototyp

Der initiale Prototyp synchronisiert das validierte Prisma-Schema vor dem Seed mit `prisma db push`. Das ist erforderlich, solange noch keine initiale SQL-Migration eingecheckt ist: `prisma migrate deploy` beendet sich ohne Migrationsdateien erfolgreich, erzeugt in einer leeren Datenbank aber keine Tabellen. Die Compose-Reihenfolge lautet deshalb Schema validieren, Prisma Client generieren, Schema synchronisieren und zuletzt idempotent seeden. Vor dem ersten produktiven Deployment wird eine geprüfte Baseline-Migration erzeugt und der Lauf auf ausschließlich `prisma migrate deploy` umgestellt.

## Datenmodell / Mermaid
<<<<<<< ours
<<<<<<< ours
=======

>>>>>>> theirs
=======

>>>>>>> theirs
```mermaid
erDiagram
  CustomerAccount ||--o{ Tenant : owns
  CustomerAccount ||--o{ Subscription : has
  Subscription ||--o{ Entitlement : grants
  Tenant ||--o{ OrganizationUnit : contains
  Tenant ||--o{ TenantCapability : configures
  Tenant ||--o{ OnboardingPlan : has
  OnboardingPlan ||--o{ OnboardingTask : contains
  Tenant ||--o{ AuditEvent : records
  User ||--o{ OperatorMembership : has
  User ||--o{ TenantMembership : has
  Tenant ||--o{ TenantMembership : authorizes
  Tenant ||--o{ RoleDefinition : defines
  RoleDefinition ||--o{ RoleAssignment : assigned
  ConfigurationTemplate ||--o{ ConfigurationTemplateVersion : versions
  ConfigurationTemplateVersion ||--o{ TemplateCapability : includes
```

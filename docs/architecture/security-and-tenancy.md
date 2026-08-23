# security-and-tenancy

Die Plattform ist ein modularer Monolith mit zwei Oberflächen: Betreiber-Control-Plane und Tenant-Plane. Tenant-Daten besitzen `tenantId`; serverseitige Guards ermitteln Tenant-Kontext aus Session, Route und Mitgliedschaft. Betreiber sehen standardmäßig Metadaten, keine Vereinsinhalte. Capabilities werden deterministisch aus Profil, Entitlements, Vorlage und Overrides aufgelöst. Kritische Änderungen erzeugen Audit Events und vorbereitete Outbox Events. Demo-Regeln sind fachlich zu validieren.

## Schreibzugriffe

Server Actions vertrauen nicht auf den Schutz eines Layouts, sondern autorisieren jeden Schreibzugriff erneut. Kundenanlage und Einladungen verlangen eine schreibberechtigte Betreiberrolle. Onboarding-Aufgaben werden zunächst über den angemeldeten Tenant-Kontext aufgelöst und anschließend mit einer Query aktualisiert, die Aufgabe und Tenant über den Onboarding-Plan verknüpft. Rollenentscheidungen liegen als testbare Policies in `packages/domain`; unbekannte, Support- und Read-only-Rollen erhalten keine schreibenden Betreiberrechte. PostgreSQL Row-Level Security bleibt für den Prototyp eine dokumentierte spätere Defense-in-Depth-Maßnahme.

## Datenmodell / Mermaid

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

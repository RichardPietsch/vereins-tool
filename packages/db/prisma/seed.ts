import { PrismaClient, TenantStatus } from "@prisma/client";
import { hash } from "bcryptjs";
import {
  capabilityCatalog,
  resolveCapabilities,
  templates,
} from "@vereins-tool/domain";

const prisma = new PrismaClient();
const passwordHash = await hash("DemoPasswort!2026", 12);

async function seedUser(email: string, name: string) {
  return prisma.user.upsert({
    where: { email },
    update: { name },
    create: { email, name, passwordHash },
  });
}

type TenantSeed = {
  customerName: string;
  number: string;
  slug: string;
  tenantName: string;
  status: TenantStatus;
  templateKey: string;
  memberCount: number;
  activities: string[];
  entitlements: string[];
  operatorEnabled: string[];
};

function sectionName(activity: string) {
  const names: Record<string, string> = {
    shooting: "Sportschießen",
    swimming: "Schwimmen",
    dance: "Tanz",
    culture: "Kultur",
  };

  return names[activity] ?? "Sport";
}

async function seedTenant(data: TenantSeed) {
  const packageName = data.entitlements.includes("funding")
    ? "Premium"
    : "Standard";
  const customer = await prisma.customerAccount.upsert({
    where: { customerNumber: data.number },
    update: { name: data.customerName, status: "ACTIVE", packageName },
    create: {
      customerNumber: data.number,
      name: data.customerName,
      status: "ACTIVE",
      packageName,
    },
  });

  const subscription = await prisma.subscription.upsert({
    where: { id: `sub-${data.number}` },
    update: { packageName, status: "ACTIVE" },
    create: {
      id: `sub-${data.number}`,
      customerId: customer.id,
      packageName,
      status: "ACTIVE",
    },
  });

  for (const key of data.entitlements) {
    await prisma.entitlement.upsert({
      where: { subscriptionId_key: { subscriptionId: subscription.id, key } },
      update: {},
      create: { subscriptionId: subscription.id, key },
    });
  }

  const profile = {
    schemaVersion: 1,
    organizationForm: "eingetragener Verein",
    legalForm: "e.V.",
    purposeCategories: data.activities,
    isMultiSection: data.activities.length > 1,
    memberSizeClass: data.memberCount > 500 ? "L" : "S",
    activityTypes: data.activities,
    targetGroups: ["Kinder", "Jugendliche", "Erwachsene"],
    professionalization: "ehrenamtlich",
    infrastructure: ["Vereinsheim"],
    locations: ["Demo-Ort"],
    affiliations: ["Demo-Verband"],
    priorities: ["youth"],
    digitalMaturity: "mittel",
  };
  const template = templates.find(
    (candidate) => candidate.key === data.templateKey,
  );
  if (!template)
    throw new Error(`Unknown configuration template: ${data.templateKey}`);

  const tenant = await prisma.tenant.upsert({
    where: { slug: data.slug },
    update: {
      name: data.tenantName,
      status: data.status,
      memberCount: data.memberCount,
      profile,
      templateKey: template.key,
      templateVersion: template.version,
    },
    create: {
      customerId: customer.id,
      slug: data.slug,
      name: data.tenantName,
      status: data.status,
      memberCount: data.memberCount,
      profile,
      templateKey: template.key,
      templateVersion: template.version,
    },
  });

  let root = await prisma.organizationUnit.findFirst({
    where: { tenantId: tenant.id, type: "ROOT" },
  });
  if (!root) {
    root = await prisma.organizationUnit.create({
      data: { tenantId: tenant.id, name: data.tenantName, type: "ROOT" },
    });
  }

  for (const activity of data.activities) {
    const name = sectionName(activity);
    await prisma.organizationUnit.upsert({
      where: {
        tenantId_parentId_name: {
          tenantId: tenant.id,
          parentId: root.id,
          name,
        },
      },
      update: { activityType: activity },
      create: {
        tenantId: tenant.id,
        parentId: root.id,
        name,
        type: "SECTION",
        activityType: activity,
      },
    });
  }

  const decisions = resolveCapabilities({
    profile: {
      activityTypes: data.activities,
      purposeCategories: data.activities,
      isMultiSection: data.activities.length > 1,
      memberCount: data.memberCount,
      priorities: ["youth"],
    },
    entitlements: data.entitlements,
    templateEnabled: template.enabled,
    templateRecommended: template.recommended,
    operatorEnabled: data.operatorEnabled,
    clubEnabled: [],
  });

  for (const decision of decisions.filter((item) =>
    ["ENABLED", "RECOMMENDED", "NOT_ENTITLED", "BLOCKED"].includes(item.status),
  )) {
    await prisma.tenantCapability.upsert({
      where: {
        tenantId_capabilityId_scopeOrgUnitId: {
          tenantId: tenant.id,
          capabilityId: decision.capabilityId,
          scopeOrgUnitId: "",
        },
      },
      update: {
        status: decision.status,
        source: decision.source,
        reason: decision.reason,
      },
      create: {
        tenantId: tenant.id,
        capabilityId: decision.capabilityId,
        scopeOrgUnitId: "",
        status: decision.status,
        source: decision.source,
        reason: decision.reason,
      },
    });
  }

  const plan = await prisma.onboardingPlan.upsert({
    where: { id: `plan-${data.slug}` },
    update: {},
    create: {
      id: `plan-${data.slug}`,
      tenantId: tenant.id,
      title: "Onboarding vorbereiten",
      status: "OPEN",
    },
  });
  const taskTitles = [
    "Organisationsstruktur bestätigen",
    "Vorstandsrollen prüfen",
    "Datenschutz- und KI-Einstellungen bestätigen",
    "Mitgliederimport vorbereiten",
    "Beitragsstruktur skizzieren",
  ];

  for (const [index, title] of taskTitles.entries()) {
    await prisma.onboardingTask.upsert({
      where: { id: `task-${data.slug}-${index}` },
      update: {},
      create: {
        id: `task-${data.slug}-${index}`,
        planId: plan.id,
        title,
        description:
          "Vom Verein zu bestätigen; Demo-Aufgabe mit menschlicher Freigabe.",
        status:
          index === 0 && data.status === TenantStatus.ACTIVE ? "DONE" : "OPEN",
        responsibleRole: "Vereinsadministrator",
        required: index < 3,
        sortOrder: index + 1,
        effortMinutes: 15,
        dependencies: [],
      },
    });
  }

  const auditMessages = [
    "Vorlage angewendet",
    "Modul aktiviert",
    "Sparte angelegt",
    "Ansprechpartner hinzugefügt",
    "Einladung vorbereitet",
    "Onboarding-Aufgabe abgeschlossen",
  ];
  for (const [index, message] of auditMessages.entries()) {
    await prisma.auditEvent.upsert({
      where: { id: `audit-${data.slug}-${index}` },
      update: {},
      create: {
        id: `audit-${data.slug}-${index}`,
        tenantId: tenant.id,
        type: message.replaceAll(" ", "_"),
        message,
        metadata: { demo: true },
      },
    });
  }

  return tenant;
}

for (const capability of capabilityCatalog) {
  await prisma.capabilityDefinition.upsert({
    where: { id: capability.id },
    update: {
      name: capability.name,
      category: capability.category,
      description: capability.description,
    },
    create: {
      id: capability.id,
      name: capability.name,
      category: capability.category,
      version: "1",
      description: capability.description,
    },
  });
}

for (const template of templates) {
  const configurationTemplate = await prisma.configurationTemplate.upsert({
    where: { key: template.key },
    update: { name: template.name },
    create: { key: template.key, name: template.name },
  });
  const version = await prisma.configurationTemplateVersion.upsert({
    where: {
      templateId_version: {
        templateId: configurationTemplate.id,
        version: template.version,
      },
    },
    update: { notes: template.demoRuleNote },
    create: {
      templateId: configurationTemplate.id,
      version: template.version,
      notes: template.demoRuleNote,
    },
  });

  for (const capabilityId of template.enabled) {
    await prisma.templateCapability.upsert({
      where: {
        templateVersionId_capabilityId: {
          templateVersionId: version.id,
          capabilityId,
        },
      },
      update: { status: "ENABLED" },
      create: {
        templateVersionId: version.id,
        capabilityId,
        status: "ENABLED",
      },
    });
  }
}

const operator = await seedUser("operator@local.test", "Betreiberin Demo");
await prisma.operatorMembership.upsert({
  where: { userId_role: { userId: operator.id, role: "PLATFORM_OWNER" } },
  update: {},
  create: { userId: operator.id, role: "PLATFORM_OWNER" },
});
const admin = await seedUser("verein-admin@local.test", "Vereinsadmin Demo");
const sectionLead = await seedUser(
  "schiesssportleitung@local.test",
  "Schießsportleitung Demo",
);

await seedTenant({
  customerName: "SV Adlerblick e.V.",
  number: "K-1001",
  slug: "sv-adlerblick",
  tenantName: "SV Adlerblick",
  status: TenantStatus.ACTIVE,
  templateKey: "shooting-club",
  memberCount: 180,
  activities: ["shooting"],
  entitlements: ["core", "sports", "shooting", "youth", "events"],
  operatorEnabled: ["shooting.check-in", "shooting.training-log"],
});
const multiSectionTenant = await seedTenant({
  customerName: "TSV Vielfalt e.V.",
  number: "K-1002",
  slug: "tsv-vielfalt",
  tenantName: "TSV Vielfalt",
  status: TenantStatus.ONBOARDING,
  templateKey: "multi-section-sports-club",
  memberCount: 620,
  activities: ["shooting", "swimming", "dance"],
  entitlements: [
    "core",
    "sports",
    "shooting",
    "swimming",
    "dance",
    "youth",
    "events",
    "funding",
  ],
  operatorEnabled: [
    "qualifications.management",
    "shooting.check-in",
    "shooting.training-log",
    "swimming.badges",
    "dance.groups",
    "youth.safeguarding",
  ],
});
await seedTenant({
  customerName: "Kulturkreis Lindenau e.V.",
  number: "K-1003",
  slug: "kulturkreis-lindenau",
  tenantName: "Kulturkreis Lindenau",
  status: TenantStatus.ACTIVE,
  templateKey: "small-cultural-club",
  memberCount: 75,
  activities: ["culture"],
  entitlements: ["core", "events"],
  operatorEnabled: [],
});
await seedTenant({
  customerName: "Entwurf Vereinsbund",
  number: "K-1004",
  slug: "entwurf-vereinsbund",
  tenantName: "Entwurf Vereinsbund",
  status: TenantStatus.DRAFT,
  templateKey: "multi-section-sports-club",
  memberCount: 0,
  activities: ["sports"],
  entitlements: ["core"],
  operatorEnabled: [],
});

for (const membership of [
  { user: admin, role: "TENANT_ADMIN" },
  { user: sectionLead, role: "SECTION_LEAD" },
]) {
  await prisma.tenantMembership.upsert({
    where: {
      userId_tenantId_role: {
        userId: membership.user.id,
        tenantId: multiSectionTenant.id,
        role: membership.role,
      },
    },
    update: {},
    create: {
      userId: membership.user.id,
      tenantId: multiSectionTenant.id,
      role: membership.role,
    },
  });
}

console.log("Seed complete");
await prisma.$disconnect();

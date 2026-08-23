"use server";

import { randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@vereins-tool/db";
import { getTemplate, resolveCapabilities } from "@vereins-tool/domain";
import { signIn, signOut } from "./auth";
import { safeInternalRedirect } from "./redirects";
import {
  requireOnboardingManagerBySlug,
  requireTenantManager,
} from "./security";

const newCustomerSchema = z.object({
  customerName: z.string().trim().min(3),
  tenantName: z.string().trim().min(3),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/),
  memberCount: z.coerce.number().int().nonnegative(),
  contactEmail: z.string().trim().toLowerCase().email(),
});

const onboardingTaskSchema = z.object({
  taskId: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
});

const inviteSchema = z.object({ tenantId: z.string().min(1) });

const entitlements = [
  "core",
  "sports",
  "shooting",
  "swimming",
  "dance",
  "youth",
  "events",
  "funding",
];

export async function loginAction(form: FormData) {
  const redirectTo = safeInternalRedirect(
    form.get("redirectTo"),
    "/control/customers",
  );

  await signIn("credentials", {
    email: form.get("email"),
    password: form.get("password"),
    redirectTo,
  });
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}

export async function createCustomerAction(form: FormData) {
  const operator = await requireTenantManager();
  const values = newCustomerSchema.parse(Object.fromEntries(form));
  const template = getTemplate("multi-section-sports-club");
  const profile = {
    schemaVersion: 1,
    organizationForm: "eingetragener Verein",
    legalForm: "e.V.",
    purposeCategories: ["sports", "multi-section"],
    activityTypes: ["shooting", "swimming", "dance"],
    isMultiSection: true,
    memberSizeClass: "L",
    targetGroups: ["Jugendliche", "Erwachsene"],
    professionalization: "ehrenamtlich",
    infrastructure: ["Sportanlage"],
    locations: ["Demo-Ort"],
    affiliations: ["Demo-Verband"],
    priorities: ["youth"],
    digitalMaturity: "mittel",
  };
  const decisions = resolveCapabilities({
    profile: {
      activityTypes: profile.activityTypes,
      purposeCategories: profile.purposeCategories,
      isMultiSection: profile.isMultiSection,
      memberCount: values.memberCount,
      priorities: profile.priorities,
    },
    entitlements,
    templateEnabled: template.enabled,
    templateRecommended: template.recommended,
    operatorEnabled: [
      "qualifications.management",
      "shooting.check-in",
      "shooting.training-log",
      "swimming.badges",
      "dance.groups",
      "youth.safeguarding",
    ],
    clubEnabled: [],
  });

  const tenantId = await prisma.$transaction(async (transaction) => {
    const customer = await transaction.customerAccount.create({
      data: {
        customerNumber: `K-${Date.now()}-${randomBytes(3).toString("hex")}`,
        name: values.customerName,
        status: "ACTIVE",
        packageName: "Premium",
        contacts: {
          create: {
            name: "Primärer Kontakt",
            email: values.contactEmail,
            role: "Vereinsadministrator",
          },
        },
        subscriptions: {
          create: {
            id: `sub-${values.slug}-${randomBytes(3).toString("hex")}`,
            packageName: "Premium",
            status: "ACTIVE",
            entitlements: { create: entitlements.map((key) => ({ key })) },
          },
        },
      },
    });
    const tenant = await transaction.tenant.create({
      data: {
        customerId: customer.id,
        slug: values.slug,
        name: values.tenantName,
        status: "READY_FOR_INVITATION",
        memberCount: values.memberCount,
        profile,
        templateKey: template.key,
        templateVersion: template.version,
      },
    });
    const root = await transaction.organizationUnit.create({
      data: { tenantId: tenant.id, name: values.tenantName, type: "ROOT" },
    });
    await transaction.organizationUnit.createMany({
      data: [
        { name: "Zentraler Vorstand", type: "BOARD" as const },
        { name: "Geschäftsstelle", type: "OFFICE" as const },
        {
          name: "Sportschießen",
          type: "SECTION" as const,
          activityType: "shooting",
        },
        {
          name: "Schwimmen",
          type: "SECTION" as const,
          activityType: "swimming",
        },
        { name: "Tanz", type: "SECTION" as const, activityType: "dance" },
      ].map((unit) => ({
        tenantId: tenant.id,
        parentId: root.id,
        activityType: null,
        ...unit,
      })),
    });
    await transaction.tenantCapability.createMany({
      data: decisions.map((decision) => ({
        tenantId: tenant.id,
        capabilityId: decision.capabilityId,
        status: decision.status,
        source: decision.source,
        reason: decision.reason,
      })),
    });
    const plan = await transaction.onboardingPlan.create({
      data: {
        tenantId: tenant.id,
        title: "Onboarding vorbereiten",
        status: "OPEN",
      },
    });
    await transaction.onboardingTask.createMany({
      data: [
        "Organisationsstruktur bestätigen",
        "Vorstandsrollen prüfen",
        "Datenschutz- und KI-Einstellungen bestätigen",
      ].map((title, index) => ({
        planId: plan.id,
        title,
        description: "Vom Verein zu bestätigen.",
        status: "OPEN",
        responsibleRole: "Vereinsadministrator",
        required: true,
        sortOrder: index + 1,
        effortMinutes: 15,
        dependencies: [],
      })),
    });
    await transaction.auditEvent.createMany({
      data: [
        "CustomerAccountCreated",
        "TenantDraftCreated",
        "ConfigurationTemplateApplied",
        "TenantCapabilityChanged",
        "TenantReadyForInvitation",
      ].map((type) => ({
        tenantId: tenant.id,
        actorUserId: operator.user.id,
        type,
        message: type,
        metadata: { humanApproval: true },
      })),
    });
    return tenant.id;
  });

  redirect(`/control/tenants/${tenantId}/configuration`);
}

export async function completeTaskAction(form: FormData) {
  const values = onboardingTaskSchema.parse(Object.fromEntries(form));
  const context = await requireOnboardingManagerBySlug(values.slug);
  const task = await prisma.onboardingTask.findFirst({
    where: { id: values.taskId, plan: { tenantId: context.tenant.id } },
  });
  if (!task) throw new Error("Onboarding-Aufgabe nicht gefunden");

  if (task.status !== "DONE") {
    await prisma.$transaction([
      prisma.onboardingTask.update({
        where: { id: task.id },
        data: { status: "DONE" },
      }),
      prisma.auditEvent.create({
        data: {
          tenantId: context.tenant.id,
          actorUserId: context.user.id,
          type: "OnboardingTaskCompleted",
          message: "Onboarding-Aufgabe abgeschlossen",
          metadata: { taskId: task.id },
        },
      }),
    ]);
  }
  redirect(`/app/${context.tenant.slug}/onboarding`);
}

export async function inviteAction(form: FormData) {
  const operator = await requireTenantManager();
  const { tenantId } = inviteSchema.parse(Object.fromEntries(form));
  const tenant = await prisma.tenant.findUniqueOrThrow({
    where: { id: tenantId },
    include: { customer: { include: { contacts: true } } },
  });
  const email = tenant.customer.contacts[0]?.email ?? "verein-admin@local.test";
  const invitation = await prisma.invitation.create({
    data: {
      tenantId,
      email,
      role: "TENANT_ADMIN",
      status: "PENDING",
      token: randomBytes(32).toString("hex"),
    },
  });
  const transport = nodemailer.createTransport({
    host: process.env.MAILPIT_SMTP_HOST ?? "localhost",
    port: Number(process.env.MAILPIT_SMTP_PORT ?? 1025),
    secure: false,
  });
  await transport.sendMail({
    from: "plattform@local.test",
    to: email,
    subject: "Einladung zur Vereinsplattform",
    text: `Demo-Einladung für ${tenant.name}`,
  });
  await prisma.$transaction([
    prisma.invitation.update({
      where: { id: invitation.id },
      data: { status: "SENT" },
    }),
    prisma.tenant.update({
      where: { id: tenantId },
      data: { status: "INVITED" },
    }),
    prisma.auditEvent.create({
      data: {
        tenantId,
        actorUserId: operator.user.id,
        type: "TenantAdminInvited",
        message: "Einladung an Mailpit versendet",
        metadata: { email },
      },
    }),
  ]);
  redirect(`/control/tenants/${tenantId}/configuration`);
}

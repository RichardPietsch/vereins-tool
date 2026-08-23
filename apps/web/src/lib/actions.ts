<<<<<<< ours
<<<<<<< ours
'use server';import {redirect} from 'next/navigation';import {signIn,signOut} from './auth';import {prisma} from '@vereins-tool/db';import {z} from 'zod';import {getTemplate,resolveCapabilities} from '@vereins-tool/domain';import nodemailer from 'nodemailer';
export async function loginAction(form:FormData){await signIn('credentials',{email:form.get('email'),password:form.get('password'),redirectTo:String(form.get('redirectTo')||'/control/customers')})}
export async function logoutAction(){await signOut({redirectTo:'/login'})}
const newCustomerSchema=z.object({customerName:z.string().min(3),tenantName:z.string().min(3),slug:z.string().regex(/^[a-z0-9-]+$/),memberCount:z.coerce.number().int().nonnegative(),contactEmail:z.string().email()});
export async function createCustomerAction(form:FormData){const v=newCustomerSchema.parse(Object.fromEntries(form));const customer=await prisma.customerAccount.create({data:{customerNumber:`K-${Date.now()}`,name:v.customerName,status:'ACTIVE',packageName:'Premium',contacts:{create:{name:'Primärer Kontakt',email:v.contactEmail,role:'Vereinsadministrator'}},subscriptions:{create:{id:`sub-${v.slug}`,packageName:'Premium',status:'ACTIVE',entitlements:{create:['core','sports','shooting','swimming','dance','youth','events','funding'].map(key=>({key}))}}}}});const t=getTemplate('multi-section-sports-club');const profile={schemaVersion:1,organizationForm:'eingetragener Verein',legalForm:'e.V.',purposeCategories:['sports','multi-section'],activityTypes:['shooting','swimming','dance'],isMultiSection:true,memberSizeClass:'L',targetGroups:['Jugendliche','Erwachsene'],professionalization:'ehrenamtlich',infrastructure:['Sportanlage'],locations:['Demo-Ort'],affiliations:['Demo-Verband'],priorities:['youth'],digitalMaturity:'mittel'};const tenant=await prisma.tenant.create({data:{customerId:customer.id,slug:v.slug,name:v.tenantName,status:'READY_FOR_INVITATION',memberCount:v.memberCount,profile,templateKey:t.key,templateVersion:t.version}});const root=await prisma.organizationUnit.create({data:{tenantId:tenant.id,name:v.tenantName,type:'ROOT'}});for(const [name,activityType] of [['zentraler Vorstand',null],['Geschäftsstelle',null],['Sportschießen','shooting'],['Schwimmen','swimming'],['Tanz','dance']] as const)await prisma.organizationUnit.create({data:{tenantId:tenant.id,parentId:root.id,name,type:name.includes('Vorstand')?'BOARD':name.includes('Geschäft')?'OFFICE':'SECTION',activityType}});const decisions=resolveCapabilities({profile:{activityTypes:['shooting','swimming','dance'],purposeCategories:['multi-section'],isMultiSection:true,memberCount:v.memberCount,priorities:['youth']},entitlements:['core','sports','shooting','swimming','dance','youth','events','funding'],templateEnabled:t.enabled,templateRecommended:t.recommended,operatorEnabled:['qualifications.management','shooting.check-in','shooting.training-log','swimming.badges','dance.groups','youth.safeguarding'],clubEnabled:[]});await prisma.tenantCapability.createMany({data:decisions.map(d=>({tenantId:tenant.id,capabilityId:d.capabilityId,status:d.status,source:d.source,reason:d.reason}))});const plan=await prisma.onboardingPlan.create({data:{tenantId:tenant.id,title:'Onboarding vorbereiten',status:'OPEN'}});await prisma.onboardingTask.createMany({data:['Organisationsstruktur bestätigen','Vorstandsrollen prüfen','Datenschutz- und KI-Einstellungen bestätigen'].map((title,i)=>({planId:plan.id,title,description:'Vom Verein zu bestätigen.',status:'OPEN',responsibleRole:'Vereinsadministrator',required:true,sortOrder:i+1,effortMinutes:15,dependencies:[]}))});await prisma.auditEvent.createMany({data:['CustomerAccountCreated','TenantDraftCreated','ConfigurationTemplateApplied','TenantCapabilityChanged','TenantReadyForInvitation'].map(type=>({tenantId:tenant.id,type,message:type,metadata:{humanApproval:true}}))});redirect(`/control/tenants/${tenant.id}/configuration`)}
export async function completeTaskAction(form:FormData){const id=String(form.get('taskId'));const slug=String(form.get('slug'));await prisma.onboardingTask.update({where:{id},data:{status:'DONE'}});const tenant=await prisma.tenant.findUniqueOrThrow({where:{slug}});await prisma.auditEvent.create({data:{tenantId:tenant.id,type:'OnboardingTaskCompleted',message:'Onboarding-Aufgabe abgeschlossen',metadata:{taskId:id}}});redirect(`/app/${slug}/onboarding`)}
export async function inviteAction(form:FormData){const tenantId=String(form.get('tenantId'));const tenant=await prisma.tenant.findUniqueOrThrow({where:{id:tenantId},include:{customer:{include:{contacts:true}}}});const email=tenant.customer.contacts[0]?.email??'verein-admin@local.test';await prisma.invitation.create({data:{tenantId,email,role:'TENANT_ADMIN',status:'SENT',token:`demo-${Date.now()}`}});await prisma.tenant.update({where:{id:tenantId},data:{status:'INVITED'}});await prisma.auditEvent.create({data:{tenantId,type:'TenantAdminInvited',message:'Einladung an Mailpit versendet',metadata:{email}}});const tr=nodemailer.createTransport({host:process.env.MAILPIT_SMTP_HOST??'localhost',port:Number(process.env.MAILPIT_SMTP_PORT??1025),secure:false});await tr.sendMail({from:'plattform@local.test',to:email,subject:'Einladung zur Vereinsplattform',text:`Demo-Einladung für ${tenant.name}`}).catch(()=>{});redirect(`/control/tenants/${tenantId}/configuration`)}
=======
=======
>>>>>>> theirs
"use server";
import { redirect } from "next/navigation";
import { signIn, signOut } from "./auth";
import { prisma } from "@vereins-tool/db";
import { z } from "zod";
import { getTemplate, resolveCapabilities } from "@vereins-tool/domain";
import nodemailer from "nodemailer";
import { requireOperator, requireTenantBySlug } from "./security";
export async function loginAction(form: FormData) {
  const requested = String(form.get("redirectTo") || "/control/customers");
  const redirectTo =
    requested.startsWith("/") && !requested.startsWith("//")
      ? requested
      : "/control/customers";
  await signIn("credentials", {
    email: form.get("email"),
    password: form.get("password"),
    redirectTo,
  });
}
export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}
const newCustomerSchema = z.object({
  customerName: z.string().min(3),
  tenantName: z.string().min(3),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  memberCount: z.coerce.number().int().nonnegative(),
  contactEmail: z.string().email(),
});
export async function createCustomerAction(form: FormData) {
  await requireOperator();
  const v = newCustomerSchema.parse(Object.fromEntries(form));
  const customer = await prisma.customerAccount.create({
    data: {
      customerNumber: `K-${Date.now()}`,
      name: v.customerName,
      status: "ACTIVE",
      packageName: "Premium",
      contacts: {
        create: {
          name: "Primärer Kontakt",
          email: v.contactEmail,
          role: "Vereinsadministrator",
        },
      },
      subscriptions: {
        create: {
          id: `sub-${v.slug}`,
          packageName: "Premium",
          status: "ACTIVE",
          entitlements: {
            create: [
              "core",
              "sports",
              "shooting",
              "swimming",
              "dance",
              "youth",
              "events",
              "funding",
            ].map((key) => ({ key })),
          },
        },
      },
    },
  });
  const t = getTemplate("multi-section-sports-club");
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
  const tenant = await prisma.tenant.create({
    data: {
      customerId: customer.id,
      slug: v.slug,
      name: v.tenantName,
      status: "READY_FOR_INVITATION",
      memberCount: v.memberCount,
      profile,
      templateKey: t.key,
      templateVersion: t.version,
    },
  });
  const root = await prisma.organizationUnit.create({
    data: { tenantId: tenant.id, name: v.tenantName, type: "ROOT" },
  });
  for (const [name, activityType] of [
    ["zentraler Vorstand", null],
    ["Geschäftsstelle", null],
    ["Sportschießen", "shooting"],
    ["Schwimmen", "swimming"],
    ["Tanz", "dance"],
  ] as const)
    await prisma.organizationUnit.create({
      data: {
        tenantId: tenant.id,
        parentId: root.id,
        name,
        type: name.includes("Vorstand")
          ? "BOARD"
          : name.includes("Geschäft")
            ? "OFFICE"
            : "SECTION",
        activityType,
      },
    });
  const decisions = resolveCapabilities({
    profile: {
      activityTypes: ["shooting", "swimming", "dance"],
      purposeCategories: ["multi-section"],
      isMultiSection: true,
      memberCount: v.memberCount,
      priorities: ["youth"],
    },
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
    templateEnabled: t.enabled,
    templateRecommended: t.recommended,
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
  await prisma.tenantCapability.createMany({
    data: decisions.map((d) => ({
      tenantId: tenant.id,
      capabilityId: d.capabilityId,
      status: d.status,
      source: d.source,
      reason: d.reason,
    })),
  });
  const plan = await prisma.onboardingPlan.create({
    data: {
      tenantId: tenant.id,
      title: "Onboarding vorbereiten",
      status: "OPEN",
    },
  });
  await prisma.onboardingTask.createMany({
    data: [
      "Organisationsstruktur bestätigen",
      "Vorstandsrollen prüfen",
      "Datenschutz- und KI-Einstellungen bestätigen",
    ].map((title, i) => ({
      planId: plan.id,
      title,
      description: "Vom Verein zu bestätigen.",
      status: "OPEN",
      responsibleRole: "Vereinsadministrator",
      required: true,
      sortOrder: i + 1,
      effortMinutes: 15,
      dependencies: [],
    })),
  });
  await prisma.auditEvent.createMany({
    data: [
      "CustomerAccountCreated",
      "TenantDraftCreated",
      "ConfigurationTemplateApplied",
      "TenantCapabilityChanged",
      "TenantReadyForInvitation",
    ].map((type) => ({
      tenantId: tenant.id,
      type,
      message: type,
      metadata: { humanApproval: true },
    })),
  });
  redirect(`/control/tenants/${tenant.id}/configuration`);
}
export async function completeTaskAction(form: FormData) {
  const id = String(form.get("taskId"));
  const slug = String(form.get("slug"));
  const { tenant } = await requireTenantBySlug(slug);
  const task = await prisma.onboardingTask.findFirst({
    where: { id, plan: { tenantId: tenant.id } },
  });
  if (!task) throw new Error("Onboarding-Aufgabe nicht gefunden");
  await prisma.$transaction([
    prisma.onboardingTask.update({
      where: { id: task.id },
      data: { status: "DONE" },
    }),
    prisma.auditEvent.create({
      data: {
        tenantId: tenant.id,
        type: "OnboardingTaskCompleted",
        message: "Onboarding-Aufgabe abgeschlossen",
        metadata: { taskId: task.id },
      },
    }),
  ]);
  redirect(`/app/${slug}/onboarding`);
}
export async function inviteAction(form: FormData) {
  await requireOperator();
  const tenantId = String(form.get("tenantId"));
  const tenant = await prisma.tenant.findUniqueOrThrow({
    where: { id: tenantId },
    include: { customer: { include: { contacts: true } } },
  });
  const email = tenant.customer.contacts[0]?.email ?? "verein-admin@local.test";
  const tr = nodemailer.createTransport({
    host: process.env.MAILPIT_SMTP_HOST ?? "localhost",
    port: Number(process.env.MAILPIT_SMTP_PORT ?? 1025),
    secure: false,
  });
  await tr.sendMail({
    from: "plattform@local.test",
    to: email,
    subject: "Einladung zur Vereinsplattform",
    text: `Demo-Einladung für ${tenant.name}`,
  });
  await prisma.$transaction([
    prisma.invitation.create({
      data: {
        tenantId,
        email,
        role: "TENANT_ADMIN",
        status: "SENT",
        token: `demo-${Date.now()}`,
      },
    }),
    prisma.tenant.update({
      where: { id: tenantId },
      data: { status: "INVITED" },
    }),
    prisma.auditEvent.create({
      data: {
        tenantId,
        type: "TenantAdminInvited",
        message: "Einladung an Mailpit versendet",
        metadata: { email },
      },
    }),
  ]);
  redirect(`/control/tenants/${tenantId}/configuration`);
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

<<<<<<< ours
<<<<<<< ours
export type CapabilityStatus='ENABLED'|'RECOMMENDED'|'DISABLED'|'LOCKED'|'BLOCKED'|'NOT_ENTITLED';
export type CapabilityDefinition={id:string;name:string;category:string;description:string;dependencies?:string[];entitlements?:string[];recommendedFor?:string[];widgets?:string[];scope?:'tenant'|'section';clubEditable:boolean};
export const capabilityCatalog:CapabilityDefinition[]=[
{id:'core.members',name:'Mitglieder',category:'Kern',description:'Mitgliederprofile und Übersichten',entitlements:['core'],widgets:['members.overview'],clubEditable:false},{id:'core.roles',name:'Rollen',category:'Kern',description:'Rollen und Verantwortlichkeiten',entitlements:['core'],clubEditable:false},{id:'core.tasks',name:'Aufgaben',category:'Kern',description:'Aufgaben und Fristen',entitlements:['core'],widgets:['tasks.open'],clubEditable:true},{id:'core.calendar',name:'Kalender',category:'Kern',description:'Termine und Fristen',entitlements:['core'],widgets:['calendar.next'],clubEditable:true},{id:'core.documents',name:'Dokumente',category:'Kern',description:'Vereinswissen und Dokumente',entitlements:['core'],widgets:['documents.recent'],clubEditable:true},{id:'core.communication',name:'Kommunikation',category:'Kern',description:'Mitteilungen',entitlements:['core'],clubEditable:true},{id:'core.assistant',name:'Assistent',category:'Kern',description:'Mock-Hinweise ohne externe KI',entitlements:['core'],widgets:['assistant.hints'],clubEditable:true},
{id:'events.planning',name:'Veranstaltungen',category:'Fachmodule',description:'Planung von Veranstaltungen',dependencies:['core.calendar','core.tasks'],entitlements:['events'],widgets:['events.next'],clubEditable:true},{id:'qualifications.management',name:'Qualifikationen',category:'Nachweise',description:'Demo-Verwaltung von Qualifikationen',dependencies:['core.members'],entitlements:['sports'],widgets:['qualifications.open'],clubEditable:true},{id:'funding.radar',name:'FörderRadar',category:'Finanzen',description:'Demo-Hinweise auf Fördermöglichkeiten',dependencies:['core.tasks'],entitlements:['funding'],recommendedFor:['multi-section'],widgets:['funding.hint'],clubEditable:true},{id:'sports.training',name:'Training',category:'Sport',description:'Trainingseinheiten',dependencies:['core.calendar'],entitlements:['sports'],recommendedFor:['sports','multi-section'],widgets:['training.next'],scope:'section',clubEditable:true},{id:'shooting.check-in',name:'Schießstand-Check-in',category:'Schützen',description:'Demo-Check-in für Schießstand',dependencies:['sports.training'],entitlements:['shooting'],recommendedFor:['shooting'],widgets:['shooting.checkin'],scope:'section',clubEditable:true},{id:'shooting.training-log',name:'Digitales Schießbuch',category:'Schützen',description:'Demo-Schießbuch, keine rechtssichere Fachfunktion',dependencies:['shooting.check-in'],entitlements:['shooting'],recommendedFor:['shooting'],widgets:['shooting.log'],scope:'section',clubEditable:true},{id:'swimming.badges',name:'Schwimmabzeichen',category:'Schwimmen',description:'Demo-Abzeichenübersicht',dependencies:['sports.training'],entitlements:['swimming'],recommendedFor:['swimming'],widgets:['swimming.badges'],scope:'section',clubEditable:true},{id:'dance.groups',name:'Tanzgruppen',category:'Tanz',description:'Gruppen und Proben',dependencies:['core.calendar'],entitlements:['dance'],recommendedFor:['dance'],widgets:['dance.groups'],scope:'section',clubEditable:true},{id:'youth.safeguarding',name:'Jugend-Schutzworkflow',category:'Jugend',description:'Demo-Workflow mit menschlicher Freigabe',dependencies:['core.roles'],entitlements:['youth'],recommendedFor:['youth'],widgets:['youth.safeguarding'],clubEditable:false}];
export const catalogById=new Map(capabilityCatalog.map(c=>[c.id,c]));
=======
=======
>>>>>>> theirs
export type CapabilityStatus =
  | "ENABLED"
  | "RECOMMENDED"
  | "DISABLED"
  | "LOCKED"
  | "BLOCKED"
  | "NOT_ENTITLED";
export type CapabilityDefinition = {
  id: string;
  name: string;
  category: string;
  description: string;
  dependencies?: string[];
  entitlements?: string[];
  recommendedFor?: string[];
  widgets?: string[];
  scope?: "tenant" | "section";
  clubEditable: boolean;
};
export const capabilityCatalog: CapabilityDefinition[] = [
  {
    id: "core.members",
    name: "Mitglieder",
    category: "Kern",
    description: "Mitgliederprofile und Übersichten",
    entitlements: ["core"],
    widgets: ["members.overview"],
    clubEditable: false,
  },
  {
    id: "core.roles",
    name: "Rollen",
    category: "Kern",
    description: "Rollen und Verantwortlichkeiten",
    entitlements: ["core"],
    clubEditable: false,
  },
  {
    id: "core.tasks",
    name: "Aufgaben",
    category: "Kern",
    description: "Aufgaben und Fristen",
    entitlements: ["core"],
    widgets: ["tasks.open"],
    clubEditable: true,
  },
  {
    id: "core.calendar",
    name: "Kalender",
    category: "Kern",
    description: "Termine und Fristen",
    entitlements: ["core"],
    widgets: ["calendar.next"],
    clubEditable: true,
  },
  {
    id: "core.documents",
    name: "Dokumente",
    category: "Kern",
    description: "Vereinswissen und Dokumente",
    entitlements: ["core"],
    widgets: ["documents.recent"],
    clubEditable: true,
  },
  {
    id: "core.communication",
    name: "Kommunikation",
    category: "Kern",
    description: "Mitteilungen",
    entitlements: ["core"],
    clubEditable: true,
  },
  {
    id: "core.assistant",
    name: "Assistent",
    category: "Kern",
    description: "Mock-Hinweise ohne externe KI",
    entitlements: ["core"],
    widgets: ["assistant.hints"],
    clubEditable: true,
  },
  {
    id: "events.planning",
    name: "Veranstaltungen",
    category: "Fachmodule",
    description: "Planung von Veranstaltungen",
    dependencies: ["core.calendar", "core.tasks"],
    entitlements: ["events"],
    widgets: ["events.next"],
    clubEditable: true,
  },
  {
    id: "qualifications.management",
    name: "Qualifikationen",
    category: "Nachweise",
    description: "Demo-Verwaltung von Qualifikationen",
    dependencies: ["core.members"],
    entitlements: ["sports"],
    widgets: ["qualifications.open"],
    clubEditable: true,
  },
  {
    id: "funding.radar",
    name: "FörderRadar",
    category: "Finanzen",
    description: "Demo-Hinweise auf Fördermöglichkeiten",
    dependencies: ["core.tasks"],
    entitlements: ["funding"],
    recommendedFor: ["multi-section"],
    widgets: ["funding.hint"],
    clubEditable: true,
  },
  {
    id: "sports.training",
    name: "Training",
    category: "Sport",
    description: "Trainingseinheiten",
    dependencies: ["core.calendar"],
    entitlements: ["sports"],
    recommendedFor: ["sports", "multi-section"],
    widgets: ["training.next"],
    scope: "section",
    clubEditable: true,
  },
  {
    id: "shooting.check-in",
    name: "Schießstand-Check-in",
    category: "Schützen",
    description: "Demo-Check-in für Schießstand",
    dependencies: ["sports.training"],
    entitlements: ["shooting"],
    recommendedFor: ["shooting"],
    widgets: ["shooting.checkin"],
    scope: "section",
    clubEditable: true,
  },
  {
    id: "shooting.training-log",
    name: "Digitales Schießbuch",
    category: "Schützen",
    description: "Demo-Schießbuch, keine rechtssichere Fachfunktion",
    dependencies: ["shooting.check-in"],
    entitlements: ["shooting"],
    recommendedFor: ["shooting"],
    widgets: ["shooting.log"],
    scope: "section",
    clubEditable: true,
  },
  {
    id: "swimming.badges",
    name: "Schwimmabzeichen",
    category: "Schwimmen",
    description: "Demo-Abzeichenübersicht",
    dependencies: ["sports.training"],
    entitlements: ["swimming"],
    recommendedFor: ["swimming"],
    widgets: ["swimming.badges"],
    scope: "section",
    clubEditable: true,
  },
  {
    id: "dance.groups",
    name: "Tanzgruppen",
    category: "Tanz",
    description: "Gruppen und Proben",
    dependencies: ["core.calendar"],
    entitlements: ["dance"],
    recommendedFor: ["dance"],
    widgets: ["dance.groups"],
    scope: "section",
    clubEditable: true,
  },
  {
    id: "youth.safeguarding",
    name: "Jugend-Schutzworkflow",
    category: "Jugend",
    description: "Demo-Workflow mit menschlicher Freigabe",
    dependencies: ["core.roles"],
    entitlements: ["youth"],
    recommendedFor: ["youth"],
    widgets: ["youth.safeguarding"],
    clubEditable: false,
  },
];
export const catalogById = new Map(capabilityCatalog.map((c) => [c.id, c]));
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

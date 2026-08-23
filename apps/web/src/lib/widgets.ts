<<<<<<< ours
<<<<<<< ours
export const widgetRegistry=[{id:'tasks.open',title:'Offene Aufgaben',capability:'core.tasks',roles:['TENANT_ADMIN','SECTION_LEAD','MEMBER'],scope:'tenant',priority:10,emptyState:'Keine offenen Aufgaben.'},{id:'calendar.next',title:'Nächste Fristen',capability:'core.calendar',roles:['TENANT_ADMIN','MEMBER'],scope:'tenant',priority:20,emptyState:'Keine Fristen in den nächsten Tagen.'},{id:'members.overview',title:'Mitgliederübersicht',capability:'core.members',roles:['TENANT_ADMIN'],scope:'tenant',priority:30,emptyState:'Noch keine Mitglieder importiert.'},{id:'documents.recent',title:'Aktuelle Dokumente',capability:'core.documents',roles:['TENANT_ADMIN','MEMBER'],scope:'tenant',priority:40,emptyState:'Keine Dokumente vorhanden.'},{id:'funding.hint',title:'Förderhinweis',capability:'funding.radar',roles:['TENANT_ADMIN'],scope:'tenant',priority:50,emptyState:'Keine passenden Hinweise.'},{id:'qualifications.open',title:'Offene Qualifikationen',capability:'qualifications.management',roles:['TENANT_ADMIN','SECTION_LEAD'],scope:'section',priority:60,emptyState:'Keine offenen Nachweise.'},{id:'training.next',title:'Nächste Trainingseinheit',capability:'sports.training',roles:['TENANT_ADMIN','SECTION_LEAD','MEMBER'],scope:'section',priority:70,emptyState:'Kein Training geplant.'},{id:'shooting.checkin',title:'Schießstand-Check-in',capability:'shooting.check-in',roles:['TENANT_ADMIN','SECTION_LEAD'],scope:'shooting',priority:80,emptyState:'Check-in Demo öffnen.'},{id:'shooting.log',title:'Letzte Schießbucheinträge',capability:'shooting.training-log',roles:['TENANT_ADMIN','SECTION_LEAD'],scope:'shooting',priority:90,emptyState:'Noch keine Demo-Einträge.'},{id:'swimming.badges',title:'Schwimmabzeichen',capability:'swimming.badges',roles:['TENANT_ADMIN','SECTION_LEAD'],scope:'swimming',priority:80,emptyState:'Abzeichenübersicht öffnen.'},{id:'dance.groups',title:'Tanzgruppen',capability:'dance.groups',roles:['TENANT_ADMIN','SECTION_LEAD'],scope:'dance',priority:80,emptyState:'Gruppen und Proben anzeigen.'},{id:'youth.safeguarding',title:'Jugend-Schutzworkflow',capability:'youth.safeguarding',roles:['TENANT_ADMIN'],scope:'tenant',priority:95,emptyState:'Menschliche Freigabe erforderlich.'},{id:'assistant.hints',title:'Assistentenhinweise',capability:'core.assistant',roles:['TENANT_ADMIN'],scope:'tenant',priority:15,emptyState:'Keine Hinweise.'}];
export function visibleWidgets(active:string[],role:string,scope?:string){return widgetRegistry.filter(w=>active.includes(w.capability)&&w.roles.includes(role)&&(w.scope==='tenant'||!scope||w.scope==='section'||w.scope===scope)).sort((a,b)=>a.priority-b.priority)}
=======
=======
>>>>>>> theirs
export const widgetRegistry = [
  {
    id: "tasks.open",
    title: "Offene Aufgaben",
    capability: "core.tasks",
    roles: ["TENANT_ADMIN", "SECTION_LEAD", "MEMBER"],
    scope: "tenant",
    priority: 10,
    emptyState: "Keine offenen Aufgaben.",
  },
  {
    id: "calendar.next",
    title: "Nächste Fristen",
    capability: "core.calendar",
    roles: ["TENANT_ADMIN", "MEMBER"],
    scope: "tenant",
    priority: 20,
    emptyState: "Keine Fristen in den nächsten Tagen.",
  },
  {
    id: "members.overview",
    title: "Mitgliederübersicht",
    capability: "core.members",
    roles: ["TENANT_ADMIN"],
    scope: "tenant",
    priority: 30,
    emptyState: "Noch keine Mitglieder importiert.",
  },
  {
    id: "documents.recent",
    title: "Aktuelle Dokumente",
    capability: "core.documents",
    roles: ["TENANT_ADMIN", "MEMBER"],
    scope: "tenant",
    priority: 40,
    emptyState: "Keine Dokumente vorhanden.",
  },
  {
    id: "funding.hint",
    title: "Förderhinweis",
    capability: "funding.radar",
    roles: ["TENANT_ADMIN"],
    scope: "tenant",
    priority: 50,
    emptyState: "Keine passenden Hinweise.",
  },
  {
    id: "qualifications.open",
    title: "Offene Qualifikationen",
    capability: "qualifications.management",
    roles: ["TENANT_ADMIN", "SECTION_LEAD"],
    scope: "section",
    priority: 60,
    emptyState: "Keine offenen Nachweise.",
  },
  {
    id: "training.next",
    title: "Nächste Trainingseinheit",
    capability: "sports.training",
    roles: ["TENANT_ADMIN", "SECTION_LEAD", "MEMBER"],
    scope: "section",
    priority: 70,
    emptyState: "Kein Training geplant.",
  },
  {
    id: "shooting.checkin",
    title: "Schießstand-Check-in",
    capability: "shooting.check-in",
    roles: ["TENANT_ADMIN", "SECTION_LEAD"],
    scope: "shooting",
    priority: 80,
    emptyState: "Check-in Demo öffnen.",
  },
  {
    id: "shooting.log",
    title: "Letzte Schießbucheinträge",
    capability: "shooting.training-log",
    roles: ["TENANT_ADMIN", "SECTION_LEAD"],
    scope: "shooting",
    priority: 90,
    emptyState: "Noch keine Demo-Einträge.",
  },
  {
    id: "swimming.badges",
    title: "Schwimmabzeichen",
    capability: "swimming.badges",
    roles: ["TENANT_ADMIN", "SECTION_LEAD"],
    scope: "swimming",
    priority: 80,
    emptyState: "Abzeichenübersicht öffnen.",
  },
  {
    id: "dance.groups",
    title: "Tanzgruppen",
    capability: "dance.groups",
    roles: ["TENANT_ADMIN", "SECTION_LEAD"],
    scope: "dance",
    priority: 80,
    emptyState: "Gruppen und Proben anzeigen.",
  },
  {
    id: "youth.safeguarding",
    title: "Jugend-Schutzworkflow",
    capability: "youth.safeguarding",
    roles: ["TENANT_ADMIN"],
    scope: "tenant",
    priority: 95,
    emptyState: "Menschliche Freigabe erforderlich.",
  },
  {
    id: "assistant.hints",
    title: "Assistentenhinweise",
    capability: "core.assistant",
    roles: ["TENANT_ADMIN"],
    scope: "tenant",
    priority: 15,
    emptyState: "Keine Hinweise.",
  },
];
export function visibleWidgets(active: string[], role: string, scope?: string) {
  return widgetRegistry
    .filter(
      (w) =>
        active.includes(w.capability) &&
        w.roles.includes(role) &&
        (w.scope === "tenant" ||
          !scope ||
          w.scope === "section" ||
          w.scope === scope),
    )
    .sort((a, b) => a.priority - b.priority);
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

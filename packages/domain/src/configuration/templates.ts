<<<<<<< ours
<<<<<<< ours
export type ConfigurationTemplate={key:string;name:string;version:number;enabled:string[];recommended:string[];demoRuleNote:string};
export const templates:ConfigurationTemplate[]=[{key:'small-cultural-club',name:'Small Cultural Club',version:1,enabled:['core.members','core.roles','core.tasks','core.calendar','core.documents','core.communication','events.planning'],recommended:['core.assistant'],demoRuleNote:'Demo-Regeln; fachlich zu validieren.'},{key:'shooting-club',name:'Shooting Club',version:1,enabled:['core.members','core.roles','core.tasks','core.calendar','core.documents','core.communication','core.assistant','qualifications.management','sports.training','shooting.check-in','shooting.training-log'],recommended:['youth.safeguarding'],demoRuleNote:'Schützen-Fachregeln sind reine Demo-Regeln, nicht rechtlich validiert.'},{key:'multi-section-sports-club',name:'Multi-Section Sports Club',version:1,enabled:['core.members','core.roles','core.tasks','core.calendar','core.documents','core.communication','core.assistant','sports.training','qualifications.management','events.planning'],recommended:['funding.radar','shooting.check-in','shooting.training-log','swimming.badges','dance.groups','youth.safeguarding'],demoRuleNote:'Mehrsparten-Regeln sind Demo-Regeln.'}];
export function getTemplate(key:string){const t=templates.find(t=>t.key===key); if(!t) throw new Error('Unknown template'); return t;}
=======
=======
>>>>>>> theirs
export type ConfigurationTemplate = {
  key: string;
  name: string;
  version: number;
  enabled: string[];
  recommended: string[];
  demoRuleNote: string;
};
export const templates: ConfigurationTemplate[] = [
  {
    key: "small-cultural-club",
    name: "Small Cultural Club",
    version: 1,
    enabled: [
      "core.members",
      "core.roles",
      "core.tasks",
      "core.calendar",
      "core.documents",
      "core.communication",
      "events.planning",
    ],
    recommended: ["core.assistant"],
    demoRuleNote: "Demo-Regeln; fachlich zu validieren.",
  },
  {
    key: "shooting-club",
    name: "Shooting Club",
    version: 1,
    enabled: [
      "core.members",
      "core.roles",
      "core.tasks",
      "core.calendar",
      "core.documents",
      "core.communication",
      "core.assistant",
      "qualifications.management",
      "sports.training",
      "shooting.check-in",
      "shooting.training-log",
    ],
    recommended: ["youth.safeguarding"],
    demoRuleNote:
      "Schützen-Fachregeln sind reine Demo-Regeln, nicht rechtlich validiert.",
  },
  {
    key: "multi-section-sports-club",
    name: "Multi-Section Sports Club",
    version: 1,
    enabled: [
      "core.members",
      "core.roles",
      "core.tasks",
      "core.calendar",
      "core.documents",
      "core.communication",
      "core.assistant",
      "sports.training",
      "qualifications.management",
      "events.planning",
    ],
    recommended: [
      "funding.radar",
      "shooting.check-in",
      "shooting.training-log",
      "swimming.badges",
      "dance.groups",
      "youth.safeguarding",
    ],
    demoRuleNote: "Mehrsparten-Regeln sind Demo-Regeln.",
  },
];
export function getTemplate(key: string) {
  const t = templates.find((t) => t.key === key);
  if (!t) throw new Error("Unknown template");
  return t;
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

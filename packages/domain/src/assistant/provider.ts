<<<<<<< ours
<<<<<<< ours
export interface AssistantProvider{getHints(input:{openTasks:number;capabilities:string[];recommended:string[]}):string[]}export class MockAssistantProvider implements AssistantProvider{getHints(i:{openTasks:number;capabilities:string[];recommended:string[]}){const h:string[]=[];if(i.openTasks)h.push(`${i.openTasks} Onboarding-Aufgaben sind noch offen.`);if(i.capabilities.includes('qualifications.management'))h.push('Für die Sportschützen-Sparte ist das Qualifikationsmodul aktiv.');if(i.recommended.includes('funding.radar'))h.push('Das FörderRadar ist empfohlen, aber noch nicht aktiviert.');h.push('Für die Jugendsparte fehlen noch Verantwortliche.');return h}}
=======
=======
>>>>>>> theirs
export interface AssistantProvider {
  getHints(input: {
    openTasks: number;
    capabilities: string[];
    recommended: string[];
  }): string[];
}
export class MockAssistantProvider implements AssistantProvider {
  getHints(i: {
    openTasks: number;
    capabilities: string[];
    recommended: string[];
  }) {
    const h: string[] = [];
    if (i.openTasks)
      h.push(`${i.openTasks} Onboarding-Aufgaben sind noch offen.`);
    if (i.capabilities.includes("qualifications.management"))
      h.push("Für die Sportschützen-Sparte ist das Qualifikationsmodul aktiv.");
    if (i.recommended.includes("funding.radar"))
      h.push("Das FörderRadar ist empfohlen, aber noch nicht aktiviert.");
    h.push("Für die Jugendsparte fehlen noch Verantwortliche.");
    return h;
  }
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

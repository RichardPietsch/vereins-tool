<<<<<<< ours
<<<<<<< ours
export type OnboardingTask={status:'OPEN'|'IN_PROGRESS'|'DONE'|'BLOCKED'};export function onboardingProgress(tasks:OnboardingTask[]){if(!tasks.length)return 0;return Math.round(tasks.filter(t=>t.status==='DONE').length/tasks.length*100)}
=======
=======
>>>>>>> theirs
export type OnboardingTask = {
  status: "OPEN" | "IN_PROGRESS" | "DONE" | "BLOCKED";
};
export function onboardingProgress(tasks: OnboardingTask[]) {
  if (!tasks.length) return 0;
  return Math.round(
    (tasks.filter((t) => t.status === "DONE").length / tasks.length) * 100,
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

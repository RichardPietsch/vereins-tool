<<<<<<< ours
<<<<<<< ours
export type TenantStatus='DRAFT'|'PRECONFIGURING'|'READY_FOR_INVITATION'|'INVITED'|'ONBOARDING'|'ACTIVE'|'SUSPENDED'|'ARCHIVED';
const allowed:Record<TenantStatus,TenantStatus[]>={DRAFT:['PRECONFIGURING','ARCHIVED'],PRECONFIGURING:['READY_FOR_INVITATION','SUSPENDED'],READY_FOR_INVITATION:['INVITED','PRECONFIGURING'],INVITED:['ONBOARDING','SUSPENDED'],ONBOARDING:['ACTIVE','SUSPENDED'],ACTIVE:['SUSPENDED','ARCHIVED'],SUSPENDED:['ACTIVE','ARCHIVED'],ARCHIVED:[]};
export function canTransitionTenantStatus(from:TenantStatus,to:TenantStatus){return allowed[from].includes(to)}
=======
=======
>>>>>>> theirs
export type TenantStatus =
  | "DRAFT"
  | "PRECONFIGURING"
  | "READY_FOR_INVITATION"
  | "INVITED"
  | "ONBOARDING"
  | "ACTIVE"
  | "SUSPENDED"
  | "ARCHIVED";
const allowed: Record<TenantStatus, TenantStatus[]> = {
  DRAFT: ["PRECONFIGURING", "ARCHIVED"],
  PRECONFIGURING: ["READY_FOR_INVITATION", "SUSPENDED"],
  READY_FOR_INVITATION: ["INVITED", "PRECONFIGURING"],
  INVITED: ["ONBOARDING", "SUSPENDED"],
  ONBOARDING: ["ACTIVE", "SUSPENDED"],
  ACTIVE: ["SUSPENDED", "ARCHIVED"],
  SUSPENDED: ["ACTIVE", "ARCHIVED"],
  ARCHIVED: [],
};
export function canTransitionTenantStatus(
  from: TenantStatus,
  to: TenantStatus,
) {
  return allowed[from].includes(to);
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

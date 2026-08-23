<<<<<<< ours
<<<<<<< ours
export function canAccessTenant(userTenantIds:string[],tenantId:string){return userTenantIds.includes(tenantId)}
export function canUseControlPlane(operatorRoles:string[]){return operatorRoles.some(r=>['PLATFORM_OWNER','CUSTOMER_SUCCESS','IMPLEMENTATION_MANAGER','SUPPORT','READ_ONLY_ANALYST'].includes(r))}
export function canChangeSecurityConfig(operatorRoles:string[]){return operatorRoles.includes('PLATFORM_OWNER')||operatorRoles.includes('IMPLEMENTATION_MANAGER')}
=======
=======
>>>>>>> theirs
export function canAccessTenant(userTenantIds: string[], tenantId: string) {
  return userTenantIds.includes(tenantId);
}
export function canUseControlPlane(operatorRoles: string[]) {
  return operatorRoles.some((r) =>
    [
      "PLATFORM_OWNER",
      "CUSTOMER_SUCCESS",
      "IMPLEMENTATION_MANAGER",
      "SUPPORT",
      "READ_ONLY_ANALYST",
    ].includes(r),
  );
}
export function canChangeSecurityConfig(operatorRoles: string[]) {
  return (
    operatorRoles.includes("PLATFORM_OWNER") ||
    operatorRoles.includes("IMPLEMENTATION_MANAGER")
  );
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

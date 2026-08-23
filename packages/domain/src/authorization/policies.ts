const controlPlaneRoles = new Set([
  "PLATFORM_OWNER",
  "CUSTOMER_SUCCESS",
  "IMPLEMENTATION_MANAGER",
  "SUPPORT",
  "READ_ONLY_ANALYST",
]);

const tenantManagerRoles = new Set([
  "PLATFORM_OWNER",
  "CUSTOMER_SUCCESS",
  "IMPLEMENTATION_MANAGER",
]);

export function canAccessTenant(userTenantIds: string[], tenantId: string) {
  return userTenantIds.includes(tenantId);
}

export function canUseControlPlane(operatorRoles: string[]) {
  return operatorRoles.some((role) => controlPlaneRoles.has(role));
}

export function canManageTenants(operatorRoles: string[]) {
  return operatorRoles.some((role) => tenantManagerRoles.has(role));
}

export function canChangeSecurityConfig(operatorRoles: string[]) {
  return (
    operatorRoles.includes("PLATFORM_OWNER") ||
    operatorRoles.includes("IMPLEMENTATION_MANAGER")
  );
}

export function canCompleteTenantOnboarding(tenantRole: string) {
  return tenantRole === "TENANT_ADMIN";
}

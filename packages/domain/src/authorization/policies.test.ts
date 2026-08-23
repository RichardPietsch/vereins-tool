import { describe, expect, it } from "vitest";
import {
  canCompleteTenantOnboarding,
  canManageTenants,
  canUseControlPlane,
} from "./policies.js";

describe("authorization policies", () => {
  it("allows only recognized operator roles into the control plane", () => {
    expect(canUseControlPlane(["PLATFORM_OWNER"])).toBe(true);
    expect(canUseControlPlane(["UNKNOWN_ROLE"])).toBe(false);
    expect(canUseControlPlane([])).toBe(false);
  });

  it("keeps read-only and support roles away from tenant mutations", () => {
    expect(canManageTenants(["PLATFORM_OWNER"])).toBe(true);
    expect(canManageTenants(["IMPLEMENTATION_MANAGER"])).toBe(true);
    expect(canManageTenants(["CUSTOMER_SUCCESS"])).toBe(true);
    expect(canManageTenants(["SUPPORT"])).toBe(false);
    expect(canManageTenants(["READ_ONLY_ANALYST"])).toBe(false);
  });

  it("restricts central onboarding completion to tenant administrators", () => {
    expect(canCompleteTenantOnboarding("TENANT_ADMIN")).toBe(true);
    expect(canCompleteTenantOnboarding("SECTION_LEAD")).toBe(false);
  });
});

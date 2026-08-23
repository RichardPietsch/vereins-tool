import { describe, expect, it } from "vitest";
import {
  resolveCapabilities,
  canTransitionTenantStatus,
  canAccessTenant,
  onboardingProgress,
  getTemplate,
} from "../index.js";
describe("domain prototype", () => {
  it("resolves dependencies and entitlements explainably", () => {
    const t = getTemplate("multi-section-sports-club");
    const r = resolveCapabilities({
      profile: {
        activityTypes: ["shooting", "swimming", "dance"],
        purposeCategories: ["multi-section"],
        isMultiSection: true,
        memberCount: 620,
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
      ],
      templateEnabled: t.enabled,
      templateRecommended: t.recommended,
      operatorEnabled: [
        "shooting.check-in",
        "shooting.training-log",
        "swimming.badges",
        "dance.groups",
        "youth.safeguarding",
      ],
      clubEnabled: [],
    });
    expect(
      r.find((x) => x.capabilityId === "shooting.training-log")?.status,
    ).toBe("ENABLED");
    expect(r.find((x) => x.capabilityId === "funding.radar")?.status).toBe(
      "NOT_ENTITLED",
    );
  });
  it("validates tenant transitions and tenant filtering", () => {
    expect(canTransitionTenantStatus("READY_FOR_INVITATION", "INVITED")).toBe(
      true,
    );
    expect(canTransitionTenantStatus("ACTIVE", "DRAFT")).toBe(false);
    expect(canAccessTenant(["a"], "b")).toBe(false);
  });
  it("calculates onboarding progress", () => {
    expect(onboardingProgress([{ status: "DONE" }, { status: "OPEN" }])).toBe(
      50,
    );
  });

  it("blocks a capability when its requested dependency is not entitled", () => {
    const decisions = resolveCapabilities({
      profile: {
        activityTypes: [],
        purposeCategories: [],
        isMultiSection: false,
        memberCount: 20,
        priorities: [],
      },
      entitlements: ["funding"],
      templateEnabled: ["core.tasks", "funding.radar"],
      templateRecommended: [],
      operatorEnabled: [],
      clubEnabled: [],
    });

    expect(
      decisions.find((item) => item.capabilityId === "core.tasks")?.status,
    ).toBe("NOT_ENTITLED");
    expect(
      decisions.find((item) => item.capabilityId === "funding.radar")?.status,
    ).toBe("BLOCKED");
  });

  it("propagates an operator lock to dependent capabilities", () => {
    const decisions = resolveCapabilities({
      profile: {
        activityTypes: [],
        purposeCategories: [],
        isMultiSection: false,
        memberCount: 20,
        priorities: [],
      },
      entitlements: ["core", "events"],
      templateEnabled: ["core.tasks", "core.calendar", "events.planning"],
      templateRecommended: [],
      operatorEnabled: [],
      clubEnabled: [],
      operatorDisabled: ["core.tasks"],
    });

    expect(
      decisions.find((item) => item.capabilityId === "core.tasks")?.status,
    ).toBe("LOCKED");
    expect(
      decisions.find((item) => item.capabilityId === "events.planning")?.status,
    ).toBe("BLOCKED");
  });
});

import { capabilityCatalog, type CapabilityStatus } from "./catalog.js";
export type TenantProfile = {
  activityTypes: string[];
  purposeCategories: string[];
  isMultiSection: boolean;
  memberCount: number;
  priorities: string[];
};
export type CapabilityInput = {
  profile: TenantProfile;
  entitlements: string[];
  templateEnabled: string[];
  templateRecommended: string[];
  operatorEnabled: string[];
  clubEnabled: string[];
  operatorDisabled?: string[];
  contextActivity?: string;
  roles?: string[];
};
export type CapabilityDecision = {
  capabilityId: string;
  status: CapabilityStatus;
  source: string;
  reason: string;
  dependencies: string[];
  changeableByClub: boolean;
};
export function resolveCapabilities(
  input: CapabilityInput,
): CapabilityDecision[] {
  const requestedEnabled = new Set([
    ...input.templateEnabled,
    ...input.operatorEnabled,
    ...input.clubEnabled,
  ]);
  const disabled = new Set(input.operatorDisabled ?? []);
  const entitled = new Set(input.entitlements);
  const effectivelyEnabled = new Set(
    capabilityCatalog
      .filter(
        (capability) =>
          requestedEnabled.has(capability.id) &&
          !disabled.has(capability.id) &&
          (capability.entitlements ?? []).every((entitlement) =>
            entitled.has(entitlement),
          ),
      )
      .map((capability) => capability.id),
  );

  // Abhängigkeiten müssen selbst wirksam aktiv sein. Die Fixpunkt-Berechnung
  // verhindert, dass eine nur angeforderte, aber gesperrte oder nicht
  // berechtigte Capability ihre abhängigen Module fälschlich freischaltet.
  let changed = true;
  while (changed) {
    changed = false;
    for (const capability of capabilityCatalog) {
      if (
        effectivelyEnabled.has(capability.id) &&
        (capability.dependencies ?? []).some(
          (dependency) => !effectivelyEnabled.has(dependency),
        )
      ) {
        effectivelyEnabled.delete(capability.id);
        changed = true;
      }
    }
  }

  return capabilityCatalog.map((c) => {
    const missingEnt = (c.entitlements ?? []).filter((e) => !entitled.has(e));
    const missingDeps = (c.dependencies ?? []).filter(
      (dependency) => !effectivelyEnabled.has(dependency),
    );
    const matches = (c.recommendedFor ?? []).some(
      (r) =>
        input.profile.activityTypes.includes(r) ||
        input.profile.purposeCategories.includes(r) ||
        input.profile.priorities.includes(r) ||
        (r === "multi-section" && input.profile.isMultiSection),
    );
    let status: CapabilityStatus = "DISABLED",
      source = "Standard",
      reason = "Nicht aktiviert";
    if (missingEnt.length) {
      status = "NOT_ENTITLED";
      reason = `Fehlendes Entitlement: ${missingEnt.join(", ")}`;
    } else if (disabled.has(c.id)) {
      status = "LOCKED";
      source = "Betreiber-Override";
      reason = "Durch Betreiber deaktiviert";
    } else if (missingDeps.length) {
      status = "BLOCKED";
      reason = `Fehlende Abhängigkeiten: ${missingDeps.join(", ")}`;
    } else if (effectivelyEnabled.has(c.id)) {
      status = "ENABLED";
      source = input.operatorEnabled.includes(c.id)
        ? "Betreiber-Vorkonfiguration"
        : input.clubEnabled.includes(c.id)
          ? "Vereinskonfiguration"
          : "Vorlage";
      reason = "Aktiv und Abhängigkeiten erfüllt";
    } else if (matches || input.templateRecommended.includes(c.id)) {
      status = "RECOMMENDED";
      source = matches ? "Vereinsprofil" : "Vorlage";
      reason = "Empfohlen anhand Profil oder Vorlage";
    }
    return {
      capabilityId: c.id,
      status,
      source,
      reason,
      dependencies: c.dependencies ?? [],
      changeableByClub: c.clubEditable,
    };
  });
}

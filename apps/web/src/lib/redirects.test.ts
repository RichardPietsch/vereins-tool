import { describe, expect, it } from "vitest";
import { safeInternalRedirect } from "./redirects";

describe("safeInternalRedirect", () => {
  const fallback = "/control/customers";

  it("accepts local paths including query parameters", () => {
    expect(safeInternalRedirect("/app/demo?scope=dance", fallback)).toBe(
      "/app/demo?scope=dance",
    );
  });

  it.each([
    "https://evil.example/path",
    "//evil.example/path",
    "/\\evil.example/path",
    "javascript:alert(1)",
    "control/customers",
  ])("rejects external or malformed redirect %s", (candidate) => {
    expect(safeInternalRedirect(candidate, fallback)).toBe(fallback);
  });
});

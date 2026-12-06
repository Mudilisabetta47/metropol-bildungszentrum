import { beforeEach, describe, expect, it } from "vitest";
import { trackEvent } from "@/lib/analytics";

describe("analytics consent and safe parameters", () => {
  beforeEach(() => {
    localStorage.clear();
    window.dataLayer = [];
  });

  it("does not emit an event without analytics consent", () => {
    expect(trackEvent("lead_submit", { course_slug: "c-ce" })).toBe(false);
    expect(window.dataLayer).toEqual([]);
  });

  it("emits only allowlisted non-personal parameters after consent", () => {
    localStorage.setItem("metropol_cookie_settings", JSON.stringify({ analytics: true }));
    const input = { course_slug: "c-ce", location_slug: "hannover", source_path: "/fuehrerschein/c-ce" };
    expect(trackEvent("course_inquiry", input)).toBe(true);
    expect(window.dataLayer).toEqual([{ event: "course_inquiry", ...input }]);
  });
});

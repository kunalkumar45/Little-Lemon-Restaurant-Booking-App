import { describe, it, expect } from "vitest";
import { fetchAPI, submitAPI } from "../api/bookingApi.js";

describe("booking API helpers", () => {
  it("returns available time slots", () => {
    expect(fetchAPI(new Date("2026-01-05T12:00:00"))).toContain("18:00");
  });
  it("accepts a complete booking", () => {
    expect(submitAPI({ date: "2026-01-05", time: "18:00", guests: "2" })).toBe(
      true,
    );
  });
  it("rejects an incomplete booking", () => {
    expect(submitAPI({ date: "", time: "", guests: "" })).toBe(false);
  });
});

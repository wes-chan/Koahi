import { describe, it, expect } from "vitest";
import { canSpend } from "../lib/usage/cap";

describe("canSpend", () => {
  it("allows a call when nothing has been used", () => {
    expect(canSpend(0, 10)).toBe(true);
  });

  it("allows the last call before the cap", () => {
    expect(canSpend(9, 10)).toBe(true);
  });

  it("blocks a call once the cap is reached", () => {
    expect(canSpend(10, 10)).toBe(false);
  });

  it("blocks a call when already over the cap", () => {
    expect(canSpend(11, 10)).toBe(false);
  });
});

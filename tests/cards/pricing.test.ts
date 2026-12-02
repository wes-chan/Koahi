import { describe, it, expect } from "vitest";
import { totalCost, isDeal, budgetTotal } from "../../lib/cards/pricing";
import { makeCard } from "../fixtures";

describe("totalCost", () => {
  it("add the total cost correctly", () => {
    expect(totalCost(10, 5)).toBe(15);
  });

  it("treats unknown shipping as $0", () => {
    expect(totalCost(10, undefined)).toBe(10);
    expect(totalCost(10, null)).toBe(10);
  });

  it("keeps free shipping as $0", () => {
    expect(totalCost(2, 0)).toBe(2);
  });

  it("handles decimals prices", () => {
    expect(totalCost(10, 5.3)).toBeCloseTo(15.3);
    expect(totalCost(4, 0.2)).toBeCloseTo(4.2);
  });
});

describe("isDeal", () => {
  it("is a deal when the total is under the target", () => {
    expect(isDeal(10, 15)).toBe(true);
  });

  it("is a deal when the total equals the target", () => {
    expect(isDeal(10, 10)).toBe(true);
  });

  it("is not a deal when the total is over the target", () => {
    expect(isDeal(15, 10)).toBe(false);
  });

  it("works with totalCost: shipping can be pushed a listing over", () => {
    expect(isDeal(totalCost(15, 8), 20)).toBe(false);
    expect(isDeal(totalCost(15, 4), 20)).toBe(true);
  });
});

describe("budgetTotal", () => {
  it("adds up all target prices", () => {
    const cards = [
      makeCard({ target_price: "20.00" }),
      makeCard({ target_price: "3.50" }),
    ];
    expect(budgetTotal(cards)).toBeCloseTo(23.5);
  });

  it("count cards without target as 0", () => {
    const cards = [
      makeCard({ target_price: "10.00" }),
      makeCard({ target_price: null }),
    ];
    expect(budgetTotal(cards)).toBe(10);
  });

  it("returns 0 for an empty list", () => {
    expect(budgetTotal([])).toBe(0);
  });
});

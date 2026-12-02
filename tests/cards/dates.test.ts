import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { daysAgoISO } from "../../lib/dates";

describe("daysAgoISO", () => {
    beforeEach(() => {
            vi.useFakeTimers();
            vi.setSystemTime(new Date("2026-12-02T00:00:00.000Z"))
            
    })

    afterEach(() => {
        vi.useRealTimers();
    })

    it("returns the date 30 days ago", () => {
        expect(daysAgoISO(30)).toBe("2026-11-02T00:00:00.000Z");
    });

     it("returns now for 0 days", () => {
        expect(daysAgoISO(0)).toBe("2026-12-02T00:00:00.000Z");
    });
})

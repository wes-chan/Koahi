import {describe, it, expect} from 'vitest';
import { filterCards } from '../lib/filter-card';
import { sampleCards } from './fixtures';

describe("filterCards", () => {
    it("matches the card name regardless of case", () => {
        const result = filterCards(sampleCards, "PsY");
        expect(result.map(card => card.name)).toEqual(["Psyduck"])
    });

    it("matches the set name regardless of case", () => {
        const result = filterCards(sampleCards, "cHaOs");
        expect(result.map(card => card.name)).toEqual(["Beedrill EX"])
    });

    it("matches the variation name regardless of case", () => {
        const result = filterCards(sampleCards, "iLLuStRaTi");
        expect(result.map(card => card.name)).toEqual(["Yanma"])
    });

    it("doesn't crash on cards without variation", () => {
        expect(() => filterCards(sampleCards, "anything")).not.toThrow();
    });

      it("returns every card for an empty or blank search", () => {
        expect(filterCards(sampleCards, "")).toHaveLength(sampleCards.length);
        expect(filterCards(sampleCards, "   ")).toHaveLength(sampleCards.length);
    });

    it("returns nothing when nothing matches", () => {
        expect(filterCards(sampleCards, "nonexistent")).toEqual([])
    });



});
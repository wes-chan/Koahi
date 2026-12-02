import type { Card } from "@/lib/types";

export function makeCard(overrides: Partial<Card> = {}): Card {
  return {
    id: "1",
    name: "Psyduck",
    set_name: "Team Rocket Returns",
    variation: null,
    target_price: "20.00",
    ...overrides,
  };
}

export const sampleCards: Card[] = [
  makeCard({ id: "1", name: "Psyduck", set_name: "Team Rocket Returns" }),
  makeCard({
    id: "2",
    name: "Beedrill EX",
    set_name: "Chaos Rising",
    variation: "SIR",
  }),
  makeCard({
    id: "3",
    name: "Yanma",
    set_name: "Destined Rivals",
    variation: "Illustration Rare",
  }),
];

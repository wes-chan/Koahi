import type { Card } from "@/lib/types";

export function filterCards(cards: Card[], query: string): Card[] {

    const search = query.trim().toLowerCase();
    if (!search) return cards;

    return cards.filter((card) => card.name.toLowerCase().includes(search) || card.set_name.toLowerCase().includes(search) || card.variation?.toLowerCase().includes(search));
}


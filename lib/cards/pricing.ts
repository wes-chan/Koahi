export function totalCost(price: number, shipping?: number | null): number {
  return price + (shipping ?? 0);
}

export function isDeal(total: number, target: number): boolean {
  return total <= target;
}

export function budgetTotal(cards: { target_price: string | null }[]): number {
  return (
    cards.reduce((sum, card) => sum + Number(card.target_price ?? 0), 0)
  );
}

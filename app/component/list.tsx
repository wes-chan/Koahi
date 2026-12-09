
import SetTarget from "./set-target";
import type { Card } from "@/lib/types";


export default function List({ cards }: { cards: Card[] }) {
  return (
    <ul className="bg-card shadow-sm rounded-2xl border border-border ">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex justify-between px-4 border-b py-4 items-center gap-3"
        >
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold truncate">{card.name}</h3>
            <p className="text-sm text-muted-foreground truncate">
              {card.set_name} {card.variation && ` · ${card.variation}`}
            </p>
          </div>

          <SetTarget cardId={card.id} currentTarget={card.target_price} />
        </li>
      ))}
    </ul>
  );
}

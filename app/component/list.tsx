
import Link from "next/link";
import SetTarget from "./set-target";
import type { Card } from "@/lib/types";



export default async function List({ cards } : { cards: Card[] }) {


  return (
    <ul className="">
      {cards.map((card) => (
        <li key={card.id} className="flex justify-between gap-3 border-t py-4 items-center">
          <Link
            href={`/cards/${card.id}`}
            className=""
          >
            <div className="min-w-0">
              <p className="text-xs truncate">{card.set_name}</p>
              <h3 className="text-sm font-bold">{card.name}</h3>
              <p className="text-sm">{card.variation} </p>
            </div>
          </Link>
         
            <SetTarget cardId={card.id} currentTarget={card.target_price}/>
        
        </li>
      ))}
    </ul>
  );
}

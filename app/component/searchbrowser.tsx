"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import List from "../component/list";
import type { Card } from "@/lib/types";
import { filterCards } from "@/lib/cards/filter-card";

export default function SearchBrowser({ cards }: { cards: Card[] }) {
  const [query, setQuery] = useState("");

  const filteredCards = filterCards(cards, query);

  return (
    <div className="space-y-3">
      <search>
        <label htmlFor="hunt-search" className="sr-only">
          Search
        </label>

        <div className="flex h-10 items-center gap-2 px-3 bg-card rounded-full border border-border shadow-sm focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/10 transition duration-200 ease-out">
          <Search aria-hidden="true" className="size-4 text-muted-foreground" />
          <input
            type="search"
            id="hunt-search"
            placeholder="Search your card"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-base min-w-0 flex-1 outline-none placeholder:text-muted-foreground bg-transparent"
          />

          {query && (
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => setQuery("")}
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          )}
        </div>
      </search>

      {filteredCards.length === 0 ? (
        <p role="status">No cards match &quot;{query}&quot;</p>
      ) : (
        <List cards={filteredCards} />
      )}
    </div>
  );
}

"use client";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import { setTarget } from "@/lib/card";
import { useState } from "react";

export default function SetTarget({ cardId }: { cardId: string }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(formData: FormData) {
    const result = await setTarget(formData);

    if (result.error) {
      setError(result.error);
      return;
    }

    setError(null);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="border px-2 py-1 rounded-sm">
        Set Target
      </PopoverTrigger>
      <PopoverContent className="border-b-3 border-primary">
        <form className="flex flex-col gap-2" action={save}>
          <label
            htmlFor="target_price"
            className="text-xs font-medium text-muted-foreground"
          >
            Target price
          </label>

          <div className="flex h-11 gap-1.5 border-2 items-center rounded-xl px-2 focus-within:border-foreground focus-within:ring-1 focus-within:ring-ring/30">
            <span className="font-mono text-muted-foreground">$</span>
            <input
              name="target_price"
              id="target_price"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              required
              placeholder="20.00"
              className=" rounded-md font-mono flex-1 min-w-0 border-0 bg-transparent outline-none"
            />
            <input type="hidden" name="id" value={cardId} />
          </div>
          <p className="text-xs text-muted-foreground">
            Shipping included - AUD
          </p>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <button type="submit" className="bg-primary rounded-md h-11 text-lg">
            Save
          </button>
        </form>
      </PopoverContent>
    </Popover>
  );
}

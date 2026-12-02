"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import { setTarget, deleteCard } from "@/lib/cards/card";
import { cn } from "cn";
import { Pencil } from "lucide-react";
import { useState } from "react";

export default function SetTarget({
  cardId,
  currentTarget,
}: {
  cardId: string;
  currentTarget: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  async function save(formData: FormData) {
    const result = await setTarget(formData);

    if (result.error) {
      setError(result.error);
      return;
    }

    setError(null);
    setOpen(false);
  }

  async function confirmDelete() {
    const formData = new FormData();
    formData.set("id", cardId);

    const result = await deleteCard(formData);

    if (result?.error) {
      setError(result.error);
      setConfirmOpen(false);
      setOpen(true);
      return;
    }

    setError(null);
    setOpen(false);
    setConfirmOpen(false);
  }

  const currentNumber = Number(currentTarget).toFixed(2);
  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          aria-label={
            currentTarget != null
              ? `Edit target, currently $${currentNumber} `
              : "Set Target"
          }
          className={cn(
            "group flex items-center h-8 px-2.5  text-sm rounded-full cursor-pointer shrink-0 ring-1 ring-inset ring-primary active:scale-95 transition-all duration-200 hover:bg-primary focus-visible:ring-2 focus-visible:ring-muted-foreground data-popup-open:bg-primary ",
            currentTarget != null
              ? "bg-accent text-muted-foreground  tabular-nums "
              : "",
          )}
        >
          {currentTarget != null ? (
            <>
              <Pencil className="h-3 w-0 mr-0 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:w-3 group-hover:mr-2 group-focus-visible:opacity-100
              group-data-popup-open:w-3 group-data-popup-open:mr-2 group-data-popup-open:opacity-100 

              pointer-coarse:w-3 pointer-coarse:mr-2 pointer-coarse:opacity-100
              
              " />
              <span className="inline-flex items-baseline font-bold ">
                <span className="text-xs text-muted-foreground font-medium">
                  $
                </span>
                {currentNumber}
              </span>
            </>
          ) : (
            <></>
          )}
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
                defaultValue={currentTarget ?? ""}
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

            <button
              type="submit"
              className="cursor-pointer bg-primary rounded-md h-11 text-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/40"
            >
              {currentTarget != null ? "Update target" : "Save"}
            </button>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setConfirmOpen(true);
              }}
              className="self-center text-xs text-destructive underline cursor-pointer"
            >
              Delete Card
            </button>
          </form>
        </PopoverContent>
      </Popover>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this card?</AlertDialogTitle>
            <AlertDialogDescription>
              It&apos;ll be removed from your hunt list. This can&apos;t be
              undone
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-white"
            >
              Delete
            </AlertDialogAction>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react"
import { addCard } from "@/lib/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Plus } from "lucide-react";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AddCard() {

    const [open, setOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function save(formData: FormData){
        setError(null);
        const result = await addCard(formData);

        if (result.error){
            setError(result.error);
            return;
        }
        setOpen(false);
    }
  return (
    <Dialog open={open} onOpenChange={setOpen} modal={false}>
      <DialogTrigger className="bg-primary py-2 px-3 rounded-xl hover:-translate-y-1 transition-transform duration-100 inline-flex items-center">
        <Plus className="mr-1 size-4" /> Add Card
      </DialogTrigger>
      <DialogContent>
        <form className="flex flex-col gap-4" action={save}>
          <DialogHeader>
            <DialogTitle>Add Card</DialogTitle>
          </DialogHeader>

          <FieldGroup>
            <div className="flex gap-4">
              <Field>
                <Label htmlFor="set_name">Set</Label>
                <Input id="set_name" name="set_name" placeholder="Aquapolis" required />
              </Field>

              <Field>
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Psyduck" required />
              </Field>
            </div>

            <Field>
              <Label htmlFor="variation">Variation - Optional</Label>
              <Input
                id="variation"
                name="variation"
                placeholder="Reverse Holo"
              />
            </Field>

            <Field>
              <Label htmlFor="search_query">eBay search</Label>
              <Input
                id="search_query"
                name="search_query"
                placeholder="psyduck aquapolois reverse"
                required
              />
            </Field>

            <Field>
              <Label htmlFor="target_price">Target price</Label>
              <Input
                type="number"
                id="target_price"
                name="target_price"
                placeholder="20"
                min="0"
                step="0.01"
                inputMode="decimal"
          
              />
            </Field>
          </FieldGroup>

          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Add to List</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

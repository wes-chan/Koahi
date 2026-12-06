"use client";
import { savePostcode } from "@/lib/profile";
import { useState } from "react";

export default function Postcode({
  postcode,
}: {
  postcode: string | null;
}) {
  const [message, setMessage] = useState<string | null>(null);

  async function handleSave(formData: FormData) {
    const result = await savePostcode(formData);
    setMessage(result.error ?? "Saved");
  }

  return (
    <section className="bg-card border border-border  rounded-2xl p-4  flex flex-col gap-y-2 ">
      <h2 className="text-2xl font-bold">Shipping postcode</h2>
      <p>Optional. Without one, shipping is estimated to Sydney (2000)</p>
      <form action={handleSave} className="">
         <label htmlFor="postcode">Australian postcode</label>
        <div className="flex gap-4">
         
           
            <input
              id="postcode"
              name="postcode"
              type="text"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              autoComplete="postal-code"
              placeholder="2000"
              defaultValue={postcode ?? ""}
              className="w-full border border-border rounded-xl px-2 text-lg shadow-sm"
            />
        

          <button type="submit" className="bg-primary text-primary-foreground rounded-xl py-2 px-3">Save</button>
        </div>
        {message && <p role="status">{message}</p>}
      </form>
    </section>
  );
}

"use client";
import { saveDiscordId } from "@/lib/profile";
import { useState } from "react";

export default function DiscordForm({
  discordId,
}: {
  discordId: string | null;
}) {
  const [message, setMessage] = useState<string | null>(null);

  async function handleSave(formData: FormData) {
    const result = await saveDiscordId(formData);
    setMessage(result.error ?? "Saved");
  }

  return (
    <section className="bg-card border border-border  rounded-2xl p-4  flex flex-col gap-y-2 ">
      <h2 className="text-2xl font-bold">Discord alerts</h2>
      <p>Koahi DMs you when a deal comes in under your target</p>
      <form action={handleSave} className="">
         <label htmlFor="discord_id">Discord user ID</label>
        <div className="flex gap-4">
         
           
            <input
              id="discord_id"
              name="discord_id"
              type="text"
              inputMode="numeric"
              pattern="\d{17,20}"
              maxLength={20}
              autoComplete="off"
              placeholder="e.g. 123456789012345678"
              defaultValue={discordId ?? ""}
              className="w-full border border-border rounded-xl px-2 text-lg shadow-sm"
            />
        

          <button type="submit" className="bg-primary text-primary-foreground rounded-xl py-2 px-3">Save</button>
        </div>
        {message && <p role="status">{message}</p>}
      </form>
    </section>
  );
}

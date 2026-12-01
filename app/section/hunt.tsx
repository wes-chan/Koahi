
import ApiStatus from "../component/api-status";
import AddCard from "../component/add-card";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getCurrentUser } from "@/lib/auth";
import { connection } from "next/server";
import SearchBrowser from "../component/searchbrowser";
import ValueOverview from "../component/valueoverview";



export default async function HuntList() {

await connection()

  const cardsQuery = supabaseAdmin
    .from("cards")
    .select("id, set_name, name, variation, target_price")
    .eq("status", "missing")
    .order("target_price", { ascending: true, nullsFirst: false });

  const userQuery = getCurrentUser();

  const [readyCard, readyUser] = await Promise.all([cardsQuery, userQuery]);

  const { data: cards, error } = readyCard;

  if (error) return <p>Error: {error.message}</p>;

  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <section className="mt-8 space-y-2">
          <div className="flex justify-between items-center">
            <h1 className=" text-5xl lg:text-6xl">{cards.length} to find</h1>
            {readyUser && <AddCard />}
          </div>
          <p className="text-sm py-4">
            Checked hourly. You&apos;re pinged when a listing, postage included,
            comes in under your target.
          </p>
          
        </section>

        <ValueOverview />

        <SearchBrowser cards={cards} />

       
      </main>

      <ApiStatus />
    </>
  );
}

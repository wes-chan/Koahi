import ApiStatus from "../component/api-status";
import AddCard from "../component/add-card";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";
import { connection } from "next/server";
import SearchBrowser from "../component/searchbrowser";
import StatTile from "../component/stat-tile";
import { daysAgoISO } from "@/lib/dates";
import { budgetTotal } from "@/lib/cards/pricing";
import HuntTabs from "@/app/component/hunt-tabs";

export default async function HuntList() {
  await connection();

  const supabase = await createClient();

  const cardsQuery = supabase
    .from("cards")
    .select("id, set_name, name, variation, target_price")
    .eq("status", "missing")
    .order("target_price", { ascending: true, nullsFirst: false });


  const dealsQuery = supabase
    .from("alerts")
    .select("id, title, url, price, shipping, total, target, alerted_at")
    .gte("alerted_at", daysAgoISO(30))
    .order("alerted_at", { ascending: false });
    

  const userQuery = getCurrentUser();

  const [readyCard, readyUser, readyDeals] = await Promise.all([
    cardsQuery,
    userQuery,
    dealsQuery,
  ]);

  const { data: cards, error } = readyCard;
  if (error) return <p>Error: {error.message}</p>;

  const deals = readyDeals.data ?? [];

  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-6">
        <section className="space-y-2">
          <div className="flex justify-between items-center">
            <h1 className=" text-4xl lg:text-5xl">Hunt list</h1>
            {readyUser && <AddCard />}
          </div>
          <p className="text-sm  text-muted-foreground">
            Checked hourly. You&apos;re pinged when a listing, postage included,
            comes in under your target.
          </p>
        </section>

        <dl className="grid grid-cols-3 gap-4 mb-4">
          <StatTile label="Watching" value={cards.length} />
          <StatTile label="Deals" value={deals.length} />
          <StatTile
            label="Budget"
            value={
              <>
                <span className="text-lg font-bold text-muted-foreground">
                  $
                </span>
                {budgetTotal(cards).toFixed(0)}
              </>
            }
          />
        </dl>
        <HuntTabs cards={cards} deals={deals}/>
      </main>

      <ApiStatus />
    </>
  );
}

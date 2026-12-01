import ApiStatus from "../component/api-status";
import AddCard from "../component/add-card";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getCurrentUser } from "@/lib/auth";
import { connection } from "next/server";
import SearchBrowser from "../component/searchbrowser";
import StatTile from "../component/stat-tile";

function daysAgoISO(days: number) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

export default async function HuntList() {
  await connection();

  const cardsQuery = supabaseAdmin
    .from("cards")
    .select("id, set_name, name, variation, target_price")
    .eq("status", "missing")
    .order("target_price", { ascending: true, nullsFirst: false });

  const thirtyDaysAgo = daysAgoISO(30);

  const dealsQuery = supabaseAdmin
    .from("alerts")
    .select("*", { count: "exact", head: true })
    .gte("alerted_at", thirtyDaysAgo);

  const userQuery = getCurrentUser();

  const [readyCard, readyUser, readyDeals] = await Promise.all([
    cardsQuery,
    userQuery,
    dealsQuery,
  ]);

  const { data: cards, error } = readyCard;
  if (error) return <p>Error: {error.message}</p>;

  const deals = readyDeals.count ?? 0;
  const toFinish =
    cards.reduce((sum, card) => sum + Number(card.target_price ?? 0), 0) ?? 0;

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
          <StatTile label="Deals" value={deals} />
          <StatTile
            label="Budget"
            value={
              <>
                <span className="text-lg font-bold text-muted-foreground">
                  $
                </span>
                {toFinish.toFixed(0)}
              </>
            }
          />
        </dl>
        <SearchBrowser cards={cards} />
      </main>

      <ApiStatus />
    </>
  );
}

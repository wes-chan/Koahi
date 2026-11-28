import Progress from "../component/progress";
import ValueOverview from "../component/valueoverview";
import List from "../component/list";
import ApiStatus from "../component/api-status";
import { Suspense } from "react";
import AddCard from "../component/add-card";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase-admin";



export default async function HuntList() {

  const { data: cards, error } = await supabaseAdmin
    .from("cards")
    .select("id, set_name, name, variation, target_price")
    .eq("status", "missing")
    .order("target_price", { ascending: true, nullsFirst: false });

  if (error) return <p>Error: {error.message}</p>;



const supabase = await createClient();
const { data: {user} } = await supabase.auth.getUser();
  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        {/* <Progress /> */}

        <section className="mt-8 space-y-2">
          <div className="flex justify-between items-center">
            <h1 className=" text-5xl lg:text-6xl">{cards.length} to find</h1>
           {user && <AddCard />}
          </div>
          <p className="text-sm py-4">
            Checked hourly. You&apos;re pinged when a listing, posting included, comes in under your target.
          </p>
        </section>

        {/* <ValueOverview /> */}

        <Suspense fallback={<p>Loading...</p>}>
          <List cards={cards}/>
        </Suspense>
      </main>
      <Suspense fallback={<p>Loading...</p>}>
        <ApiStatus />
      </Suspense>
    </>
  );
}

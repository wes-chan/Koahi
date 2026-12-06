import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { connection } from "next/server";
import DiscordForm from "../component/discord-form";
import Postcode from "../component/postcode";

export default function SettingPage() {

   

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6">
      <Link href="/" className="inline-flex items-center gap-1">
        <ArrowLeft aria-hidden="true" />
        Hunt list
      </Link>

      <h1 className=" text-4xl lg:text-5xl">Settings</h1>

      <Suspense fallback={<p className="text-muted-foreground">Loading...</p>}>
        <SettingContent />


      </Suspense>
    </main>
  );
}

async function SettingContent(){
    await connection()

    const user = await getCurrentUser();
    if (!user) redirect("/login");

    const supabase = await createClient();
    const { data: profile } = await supabase
    .from("profiles")
    .select("discord_id, postcode")
    .maybeSingle();

    return (
      <div className="flex flex-col gap-4">
    <DiscordForm discordId={profile?.discord_id ?? null}/>
    <Postcode postcode={profile?.postcode ?? null}/>
    </div>
    
    );
}


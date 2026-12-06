import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const discordId = data.user?.user_metadata?.provider_id;

      if (discordId) {
        const { error: saveError } = await supabase.from("profiles").upsert({
          user_id: data.user.id,
          discord_id: discordId,
        });
        if (saveError) {
          console.error("Couldn't save Discord ID: ", saveError);
        }
      }

      return NextResponse.redirect(`${origin}/`);
    }
  }
  return NextResponse.redirect(`${origin}/login`);
}

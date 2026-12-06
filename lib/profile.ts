"use server";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "./auth";
import { createClient } from "./supabase/server";

export async function saveDiscordId(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    return { error: "Sign in to save your Discord ID" };
  }

  const raw = String(formData.get("discord_id") ?? "").trim();
  const discord_id = raw || null;

  if (discord_id && !/^\d{17,19}$/.test(discord_id)) {
    return { error: "Enter your Discord user ID (17-19 digits)" };
  }

  const supabase = await createClient();

  const { error: insertError } = await supabase.from("profiles").upsert({
    user_id: user.sub,
    discord_id: discord_id,
  });

  if (insertError) {
    console.error("saveDiscordId failed: ", insertError);
    return { error: "Couldn't save. Try again." };
  }

  revalidatePath("/settings");
  return { success: true };
}

  export async function savePostcode(formData: FormData) {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "Sign in to save your postcode" };
    }

    const raw = String(formData.get("postcode") ?? "").trim();
    const postcode = raw || null;

      if (postcode && !/^\d{4}$/.test(postcode)) {
    return { error: "Enter a 4-digit postcode" };
  }


    const supabase = await createClient();

    const { error: insertError } = await supabase.from("profiles").upsert({
      user_id: user.sub,
      postcode: postcode,
    });

    if (insertError) {
      console.error("savePostcode failed: ", insertError);
      return { error: "Couldn't save. Try again." };
    }

    revalidatePath("/settings");
    return { success: true };
  }

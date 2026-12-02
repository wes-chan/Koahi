"use server";

import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "../supabase/supabase-admin";
import { createClient } from "../supabase/server";

export async function setTarget(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sign in to set a target" };
  }

  const id = formData.get("id");
  const price = Number(formData.get("target_price"));

  if (!id || typeof id !== "string") {
    return { error: "Card ID is invalid" };
  }

  if (!Number.isFinite(price) || price <= 0) {
    return { error: "Enter a target price above $0" };
  }

  const { error } = await supabaseAdmin
    .from("cards")
    .update({ target_price: price })
    .eq("id", id);

  if (error) {
    console.error(`setTarget failed for ${id}: `, error);
    return { error: "Couldn't save. Try again." };
  }

  revalidatePath("/");
  return { success: true };
}

export async function addCard(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Sign in to add a card" };
  }

  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const set_name = get("set_name");
  const name = get("name");
  const variation = get("variation") || null;
  const search_query = get("search_query");
  const targetRaw = get("target_price");
  const target_price = targetRaw ? Number(targetRaw) : null;

  if (!set_name) return { error: "Enter the set" };
  if (!name) return { error: "Enter the name" };
  if (!search_query) return { error: "Enter what to search eBay for" };
  if (
    target_price !== null &&
    (!Number.isFinite(target_price) || target_price <= 0)
  ) {
    return { error: "Enter a target price above $0, or leave it empty" };
  }

  const { error } = await supabaseAdmin.from("cards").insert({
    set_name,
    name,
    variation,
    search_query,
    target_price,
    status: "missing",
  });

  if (error) {
    console.error("addCard failed: ", error);
    return { error: "Couldn't add the card. Please try again" };
  }

  revalidatePath("/");
  return { success: true };
}

export async function deleteCard(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Sign in to delete a card" };
  }

  const id = formData.get("id");
  if (typeof id !== "string" || !id) return { error: "Card ID is invalid" };

  const { error } = await supabaseAdmin.from("cards").delete().eq("id", id);

  if (error) {
    console.error("deleteCard failed: ", error);
    return { error: "Couldn't delete the card. Please try again" };
  }

  revalidatePath("/");
  return { success: true };
}

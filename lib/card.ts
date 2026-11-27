"use server";

import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "./supabase-admin";
import { createClient } from "./supabase/server";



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
  const {data: {user}} = await supabase.auth.getUser();
   if (!user) {
     return { error: "Sign in to set a target" };
    
  }

  const get = (key: string) => String(formData.get(key) ?? "");
  const setName = get("set_name");
  const name = get("name");
  const variation = get("variation") || null;
  const searchQuery = get("search_query");
  const targetPrice = get("target_price");

  const { error } = await supabaseAdmin
    .from("cards")
    .insert({})

  



  
  
  
  
  revalidatePath("/");
return { success: true };


}


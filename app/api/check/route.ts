import { supabaseAdmin } from "@/lib/supabase/supabase-admin";
import { NextRequest, after } from "next/server";
import { getToken, searchEbay, getShipping } from "@/lib/ebay";
import { sendDiscord } from "@/lib/discord";
import { getUsageToday, saveUsage, DAILY_CAP } from "@/lib/api-usage";
import { totalCost, isDeal } from "@/lib/cards/pricing";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  if (
    req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return Response.json({ error: "Unauthorised" }, { status: 401 });
  }

  after(async () => {
    const { data: cards, error } = await supabaseAdmin
      .from("cards")
      .select("*")
      .eq("status", "missing");

    if (error) {
      console.error("Cards query failed: ", error);
      return;
    }

    // The main checks, and notifications

    let alerted = 0;
    let skipped = 0;
    let apiCall = 0;
    const { calls: usedToday } = await getUsageToday();

    if (usedToday >= DAILY_CAP) {
      console.log("Daily API cap reached");
      return;
    }

    const token = await getToken();
    apiCall++;

    for (const card of cards) {
      if (!card.search_query || card.target_price == null) continue;

      if (usedToday + apiCall + 1 > DAILY_CAP) break;

      let listings;

      apiCall++;

      try {
        listings = await searchEbay(
          token,
          card.search_query,
          card.target_price,
        );
      } catch (error) {
        console.error("eBay search failed: ", error);
        break;
      }

      for (const l of listings) {
        const target = Number(card.target_price);

        if (!isDeal(totalCost(l.price, l.shipping), target)) continue;
          


        // Skipping listings we've already check - saves a getItem call on repeat runs
        const { data: seen } = await supabaseAdmin
          .from("seen_listings")
          .select("item_id")
          .eq("item_id", l.itemId)
          .maybeSingle();

        if (seen) {
          skipped++;
          continue;
        }

        // eBay's search often omits shipping (e.g local pickup)

        if (l.shipping == null && usedToday + apiCall + 1 <= DAILY_CAP) {
          apiCall++;
          try {
            l.shipping = await getShipping(token, l.itemId);
            console.log(`Looked up ${l.title} - ${l.shipping}`);
          } catch (error) {
            console.error(`getItem failed for ${l.itemId}:`, error);
          }
        }

        const total = totalCost(l.price, l.shipping);
  
        // Store every listing that reaches here, deal or not, so never looked again
        // Unique item_id also stops overlapping runs from alerting twice

        const { error: claimError } = await supabaseAdmin
          .from("seen_listings")
          .insert({
            item_id: l.itemId,
            card_id: card.id,
            price: l.price,
          });

        if (claimError) {
          if (claimError.code === "23505") {
            skipped++;
          } else {
            console.error(`Claim failed for ${l.itemId}`, claimError);
          }
          continue;
        }

        // Not a deal once shipping is added. It's already stored so it's skipped next run without another getItem lookup

        if (!isDeal(total, target)) {
          continue;
        }
        const underBy = target - total;
        const shippingText =
          l.shipping != null ? `$${l.shipping.toFixed(2)}` : "??";

        try {
          await sendDiscord([
            {
              author: {
                name: `New Deal - ${card.set_name}`,
              },

              title: `${card.name} - ${card.variation ?? ""} `,
              url: l.url,
              description: l.title,
              color: 15975999,
              image: l.imageUrl ? { url: l.imageUrl } : undefined,

              footer: {
                text:
                  l.shipping == null
                    ? `${card.set_name} - Postage not included, check listing`
                    : `${card.set_name}`,
              },

              timestamp: new Date().toISOString(),

              fields: [
                {
                  name: "Price",
                  value: `$${l.price.toFixed(2)} + ${shippingText}`,
                  inline: true,
                },

                {
                  name: "Target",
                  value: `$${target.toFixed(2)}`,
                  inline: true,
                },

                {
                  name: "Under by",
                  value: `$${underBy.toFixed(2)}`,
                  inline: true,
                },
              ],
            },
          ]);

          alerted++;

          const { error: alertError } = await supabaseAdmin
            .from("alerts")
            .insert({
              item_id: l.itemId,
              card_id: card.id,
              title: l.title,
              url: l.url,
              image_url: l.imageUrl,
              price: l.price,
              shipping: l.shipping ?? null,
              total: total,
              target,
            });

          if (alertError) {
            console.error(`Failed to insert alert for ${l.itemId}`, alertError);
          }
        } catch (error) {
          // Alert failed - release the claim so the listing is retrieved next hour
          console.error(`Discord alert failed for ${l.itemId}`, error);
          const { error: releaseError } = await supabaseAdmin
            .from("seen_listings")
            .delete()
            .eq("item_id", l.itemId);

          if (releaseError) {
            console.error(
              `Failed to remove ${l.itemId} from database`,
              releaseError,
            );
          }
        }
      }

      await new Promise((r) => setTimeout(r, 200));
    }

    await saveUsage(usedToday + apiCall);
    console.log(
      `Run done: ${alerted} alerted, ${skipped} seen, ${apiCall} calls`,
    );
  });

  return Response.json({ started: true });
}

import type { Deal } from "@/lib/types";

export default function DealList({ deals }: { deals: Deal[] }) {
  if (deals.length === 0) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        No deals in the last 30 days. Koahi checks every hour, and new ones show
        up here and in your Discord DMs
      </p>
    );
  }

  return (
    <ul className="bg-card shadow-sm rounded-2xl border border-border divide-y divide-border ">
      {deals.map((deal) => {
        const price = Number(deal.price);
        const shipping = deal.shipping != null ? Number(deal.shipping) : null;
        const target = deal.target != null ? Number(deal.target) : null;
        const underBy = target != null ? target - Number(deal.total) : null;

        return (
          <li
            key={deal.id}
            className="flex justify-between px-4 py-4 items-center gap-3"
          >
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold truncate">
                {deal.title ?? "eBay listing"}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                ${price.toFixed(2)}{" "}
                {shipping != null
                  ? `+ $${shipping.toFixed(2)} postage`
                  : "+ postage unknown"}
              </p>
              <p className="text-sm text-muted-foreground">
                {underBy != null && (
                  <span className="font-semibold text-green-700 ">
                    ${underBy.toFixed(2)} under your target ·{" "}
                  </span>
                )}

                {new Date(deal.alerted_at).toLocaleDateString("en-AU", {
                  day: "numeric",
                  month: "short",
                })}
              </p>
            </div>

            {deal.url && (
              <a
                href={deal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full border border-input px-4 py-2 text-sm font-semibold hover:bg-accent"
              >
                View
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

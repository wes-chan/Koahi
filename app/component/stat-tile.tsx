export default function StatTile({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="border border-border px-3 py-2 rounded-xl bg-card shadow-sm">
      <dt className="text-base font-semibold text-muted-foreground">{label}</dt>

      <dd className="text-lg sm:text-2xl font-bold">{value}</dd>
    </div>
  );
}

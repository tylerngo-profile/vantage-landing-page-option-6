const items = [
  { label: "Launch speed", value: "Live in weeks" },
  { label: "Consistency", value: "Monthly expert cadence" },
  { label: "Audience", value: "Own subscriber relationships" },
  { label: "Measurement", value: "Track engagement + intent" },
];

const ProofSummaryBar = () => {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-5 md:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="rounded-md border border-border bg-background px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofSummaryBar;

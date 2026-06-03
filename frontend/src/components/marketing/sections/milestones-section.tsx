import { MILESTONES } from "@/constants/marketing";

export function MilestonesSection() {
  return (
    <section className="border-y border-border bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-foreground">
          Our <span className="text-primary">Milestones</span>
        </h2>
        <div className="mt-12 grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {MILESTONES.map((m) => (
            <div key={m.label} className="px-6 py-6 text-center sm:py-0">
              <p className="text-5xl font-bold text-primary">{m.value}</p>
              <p className="mt-2 text-sm font-medium text-muted">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

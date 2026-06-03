import { COMPLIANCES } from "@/constants/marketing";

export function CompliancesSection() {
  return (
    <section id="compliances" className="border-y border-border bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Global Compliance Standards</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {COMPLIANCES.map((c) => (
            <span
              key={c}
              className="rounded-full border border-primary/25 bg-primary-muted px-5 py-2 text-sm font-semibold text-primary-darker"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

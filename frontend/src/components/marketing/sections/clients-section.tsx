import { CLIENT_LOGOS } from "@/constants/marketing";

export function ClientsSection() {
  return (
    <section className="bg-section-dark py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-white/70">
          Trusted by leading organizations
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {CLIENT_LOGOS.map((name) => (
            <span
              key={name}
              className="text-lg font-bold tracking-wide text-white/90"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

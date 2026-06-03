import { LEADERSHIP } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function LeadershipSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title={
            <>
              Meet Our <em className="not-italic text-primary">Leadership</em> Team
            </>
          }
          subtitle="Industry veterans passionate about driving innovation and excellence in digital accessibility."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((leader) => (
            <article
              key={leader.name}
              className="overflow-hidden rounded-xl border border-border bg-white text-center shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-b from-primary-muted to-white">
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-darker text-2xl font-bold text-white shadow-lg">
                  {leader.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-foreground">{leader.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{leader.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-muted">{leader.expertise}</p>
                <button type="button" className="mt-4 text-sm font-semibold text-primary hover:underline">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex rounded-lg bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary-dark"
          >
            Book A Consultation
          </a>
        </div>
      </div>
    </section>
  );
}

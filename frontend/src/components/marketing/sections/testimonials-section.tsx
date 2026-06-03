import { TESTIMONIALS } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function TestimonialsSection() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title={
            <>
              Happy <em className="not-italic text-primary">Clients</em>
            </>
          }
          subtitle="Success stories from organizations that experienced the transformative impact of our accessibility solutions."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.name}
              className="flex flex-col rounded-xl border border-border bg-white p-8 shadow-sm"
            >
              <p className="flex-1 text-sm leading-relaxed text-muted">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 border-t border-border pt-6">
                <cite className="not-italic">
                  <p className="font-bold text-foreground">{t.name}</p>
                  <p className="text-sm font-medium text-primary">{t.role}</p>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

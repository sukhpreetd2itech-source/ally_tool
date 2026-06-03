import { SERVICES } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title={
            <>
              Comprehensive <em className="not-italic text-primary">Services</em>
            </>
          }
          subtitle="A full spectrum of accessibility solutions tailored to diverse business needs."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:border-primary/30 hover:shadow-lg"
            >
              <div className="h-36 bg-gradient-to-br from-primary-muted to-primary-light/50" />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                <a href="#contact" className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

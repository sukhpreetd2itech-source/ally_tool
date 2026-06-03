import { WHY_CHOOSE } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function WhyChooseSection() {
  return (
    <section className="bg-primary-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading title="Why Choose Us?" subtitle="High-quality digital solutions ensuring inclusivity, performance, and security." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-xl border border-primary/10 bg-white p-6 shadow-sm"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white" aria-hidden>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <h3 className="font-bold text-foreground">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { HERO_STATS } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function AboutSection() {
  return (
    <section id="about" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              title={
                <>
                  Accessibility <em className="not-italic text-primary">That Goes Beyond</em>{" "}
                  Compliance
                </>
              }
            />
            <p className="mt-6 text-muted leading-relaxed">
              At Ally, accessibility isn&apos;t an afterthought—it&apos;s at the heart of everything we do.
              We empower businesses to create barrier-free websites, apps, and digital platforms.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Our expert engineers eliminate digital barriers and ensure compliance with WCAG, ADA, Section 508, and more.
            </p>
            <a href="#services" className="mt-8 inline-flex font-semibold text-primary hover:underline">
              Read More About Us →
            </a>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {HERO_STATS.map((stat) => (
              <li
                key={stat.label}
                className="rounded-xl border border-border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-sm leading-snug text-muted">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

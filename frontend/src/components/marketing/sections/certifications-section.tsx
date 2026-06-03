import { CERTIFICATIONS } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function CertificationsSection() {
  return (
    <section className="bg-section-dark py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          light
          title={
            <>
              Industry Certifications & <em className="not-italic text-primary-light">Accreditations</em>
            </>
          }
          subtitle="Globally recognized certifications validating our commitment to top-notch accessibility solutions."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-md"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-muted text-primary">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-bold text-foreground">{cert.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{cert.subtitle}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

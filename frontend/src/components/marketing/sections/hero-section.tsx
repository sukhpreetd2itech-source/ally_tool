import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <h1 className="text-3xl font-extrabold uppercase leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Breaking barriers.
            <br />
            Building digital
            <br />
            <span className="text-primary">inclusion.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Empowering businesses to create barrier-free websites, apps, and digital platforms—ensuring seamless access for all users.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-primary-dark"
            >
              Book a Consultation
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary text-primary" aria-hidden>
                ▶
              </span>
              Explore Services
            </Link>
          </div>
          <Link
            href={APP_ROUTES.SIGNUP}
            className="mt-4 inline-block text-sm font-medium text-muted hover:text-primary"
          >
            Access platform →
          </Link>
        </div>

        <div className="relative flex justify-center lg:justify-end" aria-hidden>
          <div className="relative h-[320px] w-full max-w-md lg:h-[400px]">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-muted via-primary-light/60 to-white" />
            <div className="absolute bottom-8 left-8 right-8 top-8 flex items-center justify-center rounded-2xl bg-gradient-to-t from-primary/20 to-transparent">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-darker shadow-xl">
                  <svg className="h-16 w-16 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-primary-darker">Inclusive digital experiences</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

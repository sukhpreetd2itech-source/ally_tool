import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";

export function CtaSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="rounded-2xl bg-primary px-8 py-12 text-center text-white shadow-xl lg:px-14 lg:py-16">
          <h2 className="text-2xl font-bold lg:text-3xl">Ready to build digital inclusion?</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/90">
            Start with a consultation or access our multi-tenant accessibility platform.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-white px-8 py-3 text-sm font-bold text-primary hover:bg-primary-muted"
            >
              Book a Consultation
            </a>
            <Link
              href={APP_ROUTES.SIGNUP}
              className="rounded-lg border-2 border-white px-8 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Create Platform Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

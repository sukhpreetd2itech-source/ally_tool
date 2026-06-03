import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";

const FOOTER_LINKS = {
  quick: [
    { label: "GIGW 3.0", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Compliances", href: "#compliances" },
  ],
  resources: [
    { label: "Blog", href: "#blogs" },
    { label: "Case Studies", href: "#" },
    { label: "Knowledge Center", href: "#" },
  ],
  important: [
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
    { label: "Careers", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Accessibility Statement", href: "#" },
  ],
};

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-footer text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12 max-w-md">
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-bold">A</span>
            <span className="text-lg font-bold">Ally</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Seamless digital accessibility solutions supporting organizations across the US, Europe, the UK, Australia, and India.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Quick Links</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.quick.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/70 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Resources</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.resources.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/70 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Important Links</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.important.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/70 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/90">Get In Touch</h3>
            <div className="space-y-4 text-sm text-white/70">
              <p>
                <strong className="text-white">USA:</strong> Sheridan, WY 82801
                <br />
                <a href="tel:+12406630417" className="hover:text-white">+1 240 663 0417</a>
              </p>
              <p>
                <strong className="text-white">India:</strong> Sector 63, Noida, UP 201301
                <br />
                <a href="tel:+919650717244" className="hover:text-white">+91 96507 17244</a>
              </p>
              <p>
                <a href="mailto:hello@ally.com" className="font-medium text-primary-light hover:underline">
                  hello@ally.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Ally. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <Link href={APP_ROUTES.LOGIN} className="text-sm text-white/70 hover:text-white">
              Platform Sign in
            </Link>
            <a href="#main-content" className="text-sm text-white/70 hover:text-white">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

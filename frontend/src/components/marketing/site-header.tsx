"use client";

import Link from "next/link";
import { useState } from "react";
import { APP_ROUTES } from "@/constants/routes";
import { NAV_ITEMS } from "@/constants/marketing";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Ally home">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            A
          </span>
          <span className="text-lg font-bold tracking-tight text-primary">Ally</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/90 hover:bg-primary-muted hover:text-primary"
                  aria-expanded={openDropdown === item.label}
                >
                  {item.label}
                </button>
                {openDropdown === item.label && (
                  <div className="absolute left-0 top-full z-50 mt-1 w-80 rounded-xl border border-border bg-white p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block rounded-lg p-3 hover:bg-primary-muted"
                      >
                        <span className="font-medium text-foreground">{child.label}</span>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{child.description}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/90 hover:bg-primary-muted hover:text-primary"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={APP_ROUTES.LOGIN}
            className="text-sm font-medium text-foreground/80 hover:text-primary"
          >
            Sign in
          </Link>
          <Link
            href="#contact"
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Contact Us
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-foreground lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className={cn("border-t border-border bg-white lg:hidden", mobileOpen ? "block" : "hidden")}>
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-primary-muted"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={APP_ROUTES.LOGIN}
            className="rounded-lg px-3 py-2.5 text-sm font-semibold text-primary hover:bg-primary-muted"
            onClick={() => setMobileOpen(false)}
          >
            Sign in
          </Link>
          <Link
            href={APP_ROUTES.SIGNUP}
            className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-primary-muted"
            onClick={() => setMobileOpen(false)}
          >
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  );
}

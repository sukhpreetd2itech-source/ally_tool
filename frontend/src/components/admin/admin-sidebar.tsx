"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_ROUTES } from "@/constants/routes";
import { PERMISSION_KEYS } from "@/constants/permissions";
import { cn } from "@/lib/utils";
import { usePermissions } from "@/features/admin/hooks/use-permissions";

const NAV = [
  { href: APP_ROUTES.ADMIN, label: "Overview", permission: PERMISSION_KEYS.ORG_READ },
  {
    href: APP_ROUTES.ADMIN_ORGANIZATION,
    label: "Organization",
    permission: PERMISSION_KEYS.ORG_READ,
  },
  { href: APP_ROUTES.ADMIN_ROLES, label: "Roles & RBAC", permission: PERMISSION_KEYS.ROLE_MANAGE },
  { href: APP_ROUTES.ADMIN_MEMBERS, label: "Members", permission: PERMISSION_KEYS.USER_READ },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { can, loading } = usePermissions();

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-white">
      <div className="border-b border-border px-4 py-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Admin</p>
      </div>
      <nav className="flex flex-col gap-1 p-3" aria-label="Admin navigation">
        {NAV.map((item) => {
          if (!loading && !can(item.permission) && item.href !== APP_ROUTES.ADMIN) {
            return null;
          }
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-primary text-white"
                  : "text-foreground/80 hover:bg-primary-muted hover:text-primary",
              )}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href={APP_ROUTES.DASHBOARD}
          className="mt-4 rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-surface"
        >
          ← Back to app
        </Link>
      </nav>
    </aside>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { APP_ROUTES } from "@/constants/routes";
import { PERMISSION_KEYS } from "@/constants/permissions";
import { usePermissions } from "@/features/admin/hooks/use-permissions";
import { getCurrentOrganization } from "@/services/admin-service";

export default function AdminOverviewPage() {
  const { can, canAny, loading: permLoading } = usePermissions();
  const [org, setOrg] = useState<{ id: number; name: string; roleName?: string } | null>(null);

  useEffect(() => {
    if (can(PERMISSION_KEYS.ORG_READ)) {
      getCurrentOrganization()
        .then((res) => setOrg(res.data))
        .catch(() => setOrg(null));
    }
  }, [permLoading]);

  if (permLoading) {
    return <p className="text-muted">Loading...</p>;
  }

  if (
    !canAny(
      PERMISSION_KEYS.ORG_READ,
      PERMISSION_KEYS.ROLE_MANAGE,
      PERMISSION_KEYS.USER_READ,
    )
  ) {
    return (
      <p className="text-muted">
        You do not have permission to access the admin panel. Contact an organization owner.
      </p>
    );
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin overview</h1>
        <p className="mt-2 text-muted">
          Manage your organization, roles, and members. All relationships use numeric ids (1, 2, 3…).
        </p>
      </div>

      {org && (
        <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-foreground">Current organization</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="w-24 font-medium text-muted">ID</dt>
              <dd className="font-mono text-xs text-foreground">{org.id}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-24 font-medium text-muted">Name</dt>
              <dd>{org.name}</dd>
            </div>
            {org.roleName && (
              <div className="flex gap-2">
                <dt className="w-24 font-medium text-muted">Your role</dt>
                <dd>{org.roleName}</dd>
              </div>
            )}
          </dl>
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {can(PERMISSION_KEYS.ORG_READ) && (
          <li>
            <Link
              href={APP_ROUTES.ADMIN_ORGANIZATION}
              className="block rounded-xl border border-border bg-white p-5 shadow-sm hover:border-primary/40"
            >
              <h3 className="font-semibold">Organization</h3>
              <p className="mt-1 text-sm text-muted">View and edit org by id</p>
            </Link>
          </li>
        )}
        {can(PERMISSION_KEYS.ROLE_MANAGE) && (
          <li>
            <Link
              href={APP_ROUTES.ADMIN_ROLES}
              className="block rounded-xl border border-border bg-white p-5 shadow-sm hover:border-primary/40"
            >
              <h3 className="font-semibold">Roles & RBAC</h3>
              <p className="mt-1 text-sm text-muted">Create roles and assign permissions</p>
            </Link>
          </li>
        )}
        {can(PERMISSION_KEYS.USER_READ) && (
          <li>
            <Link
              href={APP_ROUTES.ADMIN_MEMBERS}
              className="block rounded-xl border border-border bg-white p-5 shadow-sm hover:border-primary/40"
            >
              <h3 className="font-semibold">Members</h3>
              <p className="mt-1 text-sm text-muted">Invite users and assign role ids</p>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

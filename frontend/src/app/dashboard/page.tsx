"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/constants/routes";
import { PERMISSION_KEYS } from "@/constants/permissions";
import {
  clearAccessToken,
  loadAccessToken,
} from "@/features/auth/hooks/use-auth-storage";
import { getMe, logout } from "@/services/auth-service";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<{
    email: string;
    permissions: string[];
  } | null>(null);

  useEffect(() => {
    loadAccessToken();
    getMe()
      .then((res) =>
        setProfile({
          email: res.data.email,
          permissions: res.data.permissions,
        }),
      )
      .catch(() => router.push(APP_ROUTES.LOGIN));
  }, [router]);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      clearAccessToken();
      router.push(APP_ROUTES.LOGIN);
    }
  };

  return (
    <div className="mx-auto flex min-h-full max-w-3xl flex-col gap-6 p-8 lg:p-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Platform</p>
        <h1 className="mt-1 text-3xl font-bold text-foreground">Dashboard</h1>
      </div>
      {profile ? (
        <>
          <p className="text-muted">
            Signed in as <strong className="text-foreground">{profile.email}</strong>
          </p>
          <div>
            <h2 className="mb-2 text-sm font-medium">Permissions</h2>
            <ul className="flex flex-wrap gap-2">
              {profile.permissions.map((p) => (
                <li
                  key={p}
                  className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="text-sm text-zinc-500">Loading profile...</p>
      )}
      <div className="flex flex-wrap gap-3">
        {profile?.permissions.some((p) =>
          [PERMISSION_KEYS.ORG_READ, PERMISSION_KEYS.ROLE_MANAGE, PERMISSION_KEYS.USER_READ].includes(
            p as typeof PERMISSION_KEYS.ORG_READ,
          ),
        ) && (
          <Link
            href={APP_ROUTES.ADMIN}
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            Admin panel
          </Link>
        )}
        <Button variant="outline" onClick={handleLogout}>
          Sign out
        </Button>
      </div>
    </div>
  );
}

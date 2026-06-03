"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { APP_ROUTES } from "@/constants/routes";
import { loadAccessToken } from "@/features/auth/hooks/use-auth-storage";
import { getMe } from "@/services/auth-service";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    loadAccessToken();
    getMe().catch(() => router.push(APP_ROUTES.LOGIN));
  }, [router]);

  return (
    <div className="flex min-h-screen bg-surface">
      <AdminSidebar />
      <div className="flex-1 overflow-auto p-6 lg:p-10">{children}</div>
    </div>
  );
}

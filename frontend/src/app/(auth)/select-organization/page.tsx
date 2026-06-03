"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/constants/routes";
import { MESSAGES } from "@/constants/messages";
import { AuthCard } from "@/features/auth/components/auth-card";
import { persistAccessToken, loadAccessToken } from "@/features/auth/hooks/use-auth-storage";
import { ApiError } from "@/services/api-client";
import {
  listOrganizations,
  switchOrganization,
  type OrganizationSummary,
} from "@/services/auth-service";

export default function SelectOrganizationPage() {
  const router = useRouter();
  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectingId, setSelectingId] = useState<number | null>(null);

  useEffect(() => {
    loadAccessToken();
    const pending = sessionStorage.getItem("pending_orgs");
    if (pending) {
      setOrganizations(JSON.parse(pending) as OrganizationSummary[]);
      setLoading(false);
      return;
    }

    listOrganizations()
      .then((res) => setOrganizations(res.data))
      .catch(() => router.push(APP_ROUTES.LOGIN))
      .finally(() => setLoading(false));
  }, [router]);

  const handleSelect = async (organizationId: number) => {
    setApiError(null);
    setSelectingId(organizationId);
    try {
      const res = await switchOrganization(organizationId);
      if (res.data.accessToken) {
        persistAccessToken(res.data.accessToken);
      }
      sessionStorage.removeItem("pending_orgs");
      sessionStorage.removeItem("pending_email");
      router.push(APP_ROUTES.DASHBOARD);
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Could not switch organization.",
      );
    } finally {
      setSelectingId(null);
    }
  };

  if (loading) {
    return <p className="text-sm text-zinc-500">{MESSAGES.LOADING}</p>;
  }

  return (
    <AuthCard
      title={MESSAGES.SELECT_ORG}
      description="Choose which workspace to open"
    >
      <div className="space-y-3">
        {organizations.map((org) => (
          <Button
            key={org.id}
            variant="outline"
            className="w-full justify-start"
            isLoading={selectingId === org.id}
            onClick={() => handleSelect(org.id)}
          >
            <span className="flex flex-col items-start text-left">
              <span className="font-medium">{org.name}</span>
              <span className="text-xs text-zinc-500">
                {org.roleName} · org #{org.id}
              </span>
            </span>
          </Button>
        ))}
        {apiError && (
          <p className="text-sm text-red-600" role="alert">
            {apiError}
          </p>
        )}
      </div>
    </AuthCard>
  );
}

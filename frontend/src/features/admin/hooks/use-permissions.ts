"use client";

import { useEffect, useState } from "react";
import { getMe } from "@/services/auth-service";
import { loadAccessToken } from "@/features/auth/hooks/use-auth-storage";

export function usePermissions() {
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAccessToken();
    getMe()
      .then((res) => setPermissions(res.data.permissions ?? []))
      .catch(() => setPermissions([]))
      .finally(() => setLoading(false));
  }, []);

  const can = (key: string) => permissions.includes(key);

  const canAny = (...keys: string[]) => keys.some((k) => permissions.includes(k));

  return { permissions, loading, can, canAny };
}

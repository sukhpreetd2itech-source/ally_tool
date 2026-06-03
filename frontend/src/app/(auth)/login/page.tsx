"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/constants/routes";
import { MESSAGES } from "@/constants/messages";
import { AuthCard } from "@/features/auth/components/auth-card";
import { FormField } from "@/features/auth/components/form-field";
import { persistAccessToken } from "@/features/auth/hooks/use-auth-storage";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/validations/auth-schemas";
import { ApiError } from "@/services/api-client";
import { login } from "@/services/auth-service";

export default function LoginPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setApiError(null);
    try {
      const res = await login(values);
      const data = res.data;

      if (data.requiresOtp) {
        router.push(
          `${APP_ROUTES.VERIFY_OTP}?email=${encodeURIComponent(values.email)}&purpose=${data.purpose ?? "TWO_FACTOR"}`,
        );
        return;
      }

      if (data.requiresOrganizationSelection && data.organizations?.length) {
        sessionStorage.setItem(
          "pending_orgs",
          JSON.stringify(data.organizations),
        );
        sessionStorage.setItem("pending_email", values.email);
        router.push(APP_ROUTES.SELECT_ORGANIZATION);
        return;
      }

      if (data.accessToken) {
        persistAccessToken(data.accessToken);
      }

      router.push(APP_ROUTES.DASHBOARD);
    } catch (err) {
      if (err instanceof ApiError) {
        setApiError(err.message);
      } else if (err instanceof TypeError) {
        setApiError(
          "Cannot reach the server. Start the backend (port 3002) and try again.",
        );
      } else {
        setApiError("Login failed. Try again.");
      }
    }
  };

  return (
    <AuthCard title="Sign in" description="Access your workspace">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          label="Email"
          id="email"
          type="email"
          placeholder="you@example.com"
          registration={register("email")}
          error={errors.email}
        />
        <FormField
          label="Password"
          id="password"
          type="password"
          placeholder="••••••••"
          registration={register("password")}
          error={errors.password}
        />
        {apiError && (
          <p className="text-sm text-red-600" role="alert">
            {apiError}
          </p>
        )}
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          {MESSAGES.LOGIN}
        </Button>
        <div className="flex flex-col gap-2 text-center text-sm">
          <Link
            href={APP_ROUTES.FORGOT_PASSWORD}
            className="text-zinc-600 hover:underline dark:text-zinc-400"
          >
            {MESSAGES.FORGOT_PASSWORD}
          </Link>
          <p>
            {MESSAGES.NO_ACCOUNT}{" "}
            <Link href={APP_ROUTES.SIGNUP} className="font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </form>
    </AuthCard>
  );
}

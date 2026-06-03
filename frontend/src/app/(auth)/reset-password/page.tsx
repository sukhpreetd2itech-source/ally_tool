"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/constants/routes";
import { MESSAGES } from "@/constants/messages";
import { AuthCard } from "@/features/auth/components/auth-card";
import { FormField } from "@/features/auth/components/form-field";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/features/auth/validations/auth-schemas";
import { ApiError } from "@/services/api-client";
import { resetPassword } from "@/services/auth-service";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email") ?? "";
  const [apiError, setApiError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: emailFromQuery },
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    setApiError(null);
    try {
      await resetPassword(values);
      router.push(APP_ROUTES.LOGIN);
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Reset failed. Try again.",
      );
    }
  };

  return (
    <AuthCard title="Reset password" description="Enter the code from your email">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          label="Email"
          id="email"
          type="email"
          registration={register("email")}
          error={errors.email}
        />
        <FormField
          label="Verification code"
          id="code"
          placeholder="123456"
          registration={register("code")}
          error={errors.code}
        />
        <FormField
          label="New password"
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
          {MESSAGES.RESET_PASSWORD}
        </Button>
        <p className="text-center text-sm">
          <Link href={APP_ROUTES.LOGIN} className="hover:underline">
            {MESSAGES.BACK_TO_LOGIN}
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">{MESSAGES.LOADING}</p>}>
      <ResetPasswordForm />
    </Suspense>
  );
}

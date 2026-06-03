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
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/features/auth/validations/auth-schemas";
import { ApiError } from "@/services/api-client";
import { forgotPassword } from "@/services/auth-service";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setApiError(null);
    try {
      await forgotPassword(values);
      router.push(
        `${APP_ROUTES.RESET_PASSWORD}?email=${encodeURIComponent(values.email)}`,
      );
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Request failed. Try again.",
      );
    }
  };

  return (
    <AuthCard
      title="Forgot password"
      description="We'll send a verification code to your email"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          label="Email"
          id="email"
          type="email"
          placeholder="you@example.com"
          registration={register("email")}
          error={errors.email}
        />
        {apiError && (
          <p className="text-sm text-red-600" role="alert">
            {apiError}
          </p>
        )}
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Send code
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

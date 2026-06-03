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
import { persistAccessToken } from "@/features/auth/hooks/use-auth-storage";
import {
  otpSchema,
  type OtpFormValues,
} from "@/features/auth/validations/auth-schemas";
import { ApiError } from "@/services/api-client";
import {
  resendOtp,
  verifyOtp,
  type OtpPurpose,
} from "@/services/auth-service";

function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email") ?? "";
  const purpose = (searchParams.get("purpose") ??
    "EMAIL_VERIFY") as OtpPurpose;
  const [apiError, setApiError] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { email: emailFromQuery },
  });

  const onSubmit = async (values: OtpFormValues) => {
    setApiError(null);
    try {
      const res = await verifyOtp({ ...values, purpose });
      const data = res.data;

      if (purpose === "PASSWORD_RESET" && data.canResetPassword) {
        router.push(
          `${APP_ROUTES.RESET_PASSWORD}?email=${encodeURIComponent(values.email)}`,
        );
        return;
      }

      if (data.requiresOrganizationSelection && data.organizations?.length) {
        sessionStorage.setItem(
          "pending_orgs",
          JSON.stringify(data.organizations),
        );
        router.push(APP_ROUTES.SELECT_ORGANIZATION);
        return;
      }

      if (data.accessToken) {
        persistAccessToken(data.accessToken);
      }

      router.push(APP_ROUTES.DASHBOARD);
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Verification failed.",
      );
    }
  };

  const handleResend = async () => {
    const email = emailFromQuery;
    if (!email) return;
    try {
      await resendOtp({ email, purpose });
      setResendMessage("A new code has been sent.");
    } catch {
      setResendMessage("If the email exists, a new code has been sent.");
    }
  };

  return (
    <AuthCard title="Verify code" description="Enter the 6-digit code from your email">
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
        {apiError && (
          <p className="text-sm text-red-600" role="alert">
            {apiError}
          </p>
        )}
        {resendMessage && (
          <p className="text-sm text-green-600">{resendMessage}</p>
        )}
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          {MESSAGES.VERIFY_OTP}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleResend}
        >
          Resend code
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

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">{MESSAGES.LOADING}</p>}>
      <VerifyOtpForm />
    </Suspense>
  );
}

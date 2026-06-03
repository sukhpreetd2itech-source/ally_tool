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
  signupSchema,
  type SignupFormValues,
} from "@/features/auth/validations/auth-schemas";
import { ApiError } from "@/services/api-client";
import { register as registerUser } from "@/services/auth-service";

export default function SignupPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (values: SignupFormValues) => {
    setApiError(null);
    try {
      await registerUser(values);
      router.push(
        `${APP_ROUTES.VERIFY_OTP}?email=${encodeURIComponent(values.email)}&purpose=EMAIL_VERIFY`,
      );
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Signup failed. Try again.",
      );
    }
  };

  return (
    <AuthCard title="Create account" description="Start your workspace">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          label="Name"
          id="name"
          placeholder="John Doe"
          registration={register("name")}
          error={errors.name}
        />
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
          {MESSAGES.SIGNUP}
        </Button>
        <p className="text-center text-sm">
          {MESSAGES.HAS_ACCOUNT}{" "}
          <Link href={APP_ROUTES.LOGIN} className="font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}

import { API_ROUTES, apiRequest } from "./api-client";

export type OtpPurpose = "EMAIL_VERIFY" | "PASSWORD_RESET" | "TWO_FACTOR";

export interface OrganizationSummary {
  id: number;
  name: string;
  roleId: number;
  roleName: string;
}

export interface AuthTokens {
  accessToken: string;
  currentOrganizationId?: number;
  permissions?: string[];
  requiresOrganizationSelection?: boolean;
  requiresOtp?: boolean;
  purpose?: OtpPurpose;
  organizations?: OrganizationSummary[];
  email?: string;
}

export function register(data: {
  email: string;
  password: string;
  name?: string;
}) {
  return apiRequest<{ email: string; message: string }>(API_ROUTES.REGISTER, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function login(data: { email: string; password: string }) {
  return apiRequest<AuthTokens>(API_ROUTES.LOGIN, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function verifyOtp(data: {
  email: string;
  code: string;
  purpose: OtpPurpose;
}) {
  return apiRequest<AuthTokens>(API_ROUTES.VERIFY_OTP, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function resendOtp(data: { email: string; purpose: OtpPurpose }) {
  return apiRequest<{ message: string }>(API_ROUTES.RESEND_OTP, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function forgotPassword(email: string) {
  return apiRequest<{ message: string }>(API_ROUTES.FORGOT_PASSWORD, {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function resetPassword(data: {
  email: string;
  code: string;
  password: string;
}) {
  return apiRequest<{ message: string }>(API_ROUTES.RESET_PASSWORD, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function switchOrganization(organizationId: number) {
  return apiRequest<AuthTokens>(API_ROUTES.SWITCH_ORGANIZATION, {
    method: "POST",
    body: JSON.stringify({ organizationId }),
  });
}

export function getMe() {
  return apiRequest<{
    id: number;
    email: string;
    status: string;
    twoFactorEnabled: boolean;
    emailVerifiedAt: string | null;
    currentOrganization: OrganizationSummary | null;
    organizations: OrganizationSummary[];
    permissions: string[];
  }>(API_ROUTES.ME);
}

export function logout() {
  return apiRequest<{ message: string }>(API_ROUTES.LOGOUT, {
    method: "POST",
    credentials: "include",
  });
}

export function listOrganizations() {
  return apiRequest<OrganizationSummary[]>(API_ROUTES.ORGANIZATIONS);
}

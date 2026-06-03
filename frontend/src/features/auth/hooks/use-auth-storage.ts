"use client";

import { getAccessToken, setAccessToken } from "@/services/api-client";

const STORAGE_KEY = "a11y_access_token";
const SESSION_COOKIE = "ally_session";

function setSessionCookie() {
  if (typeof document === "undefined") return;
  const maxAge = 7 * 24 * 60 * 60;
  document.cookie = `${SESSION_COOKIE}=1; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function clearSessionCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

export function persistAccessToken(token: string) {
  setAccessToken(token);
  if (typeof window !== "undefined") {
    sessionStorage.setItem(STORAGE_KEY, token);
    setSessionCookie();
  }
}

export function loadAccessToken() {
  if (typeof window !== "undefined") {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      setAccessToken(stored);
      setSessionCookie();
      return stored;
    }
  }
  return getAccessToken();
}

export function clearAccessToken() {
  setAccessToken(null);
  clearSessionCookie();
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

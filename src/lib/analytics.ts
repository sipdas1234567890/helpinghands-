"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const CONSENT_STORAGE_KEY = "hh_cookie_consent_v1";

export type ConsentPreference = "accepted" | "essential_only";

export function getConsentPreference(): ConsentPreference | null {
  if (typeof window === "undefined") return null;
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (stored === "accepted" || stored === "essential_only") {
    return stored;
  }
  return null;
}

export function trackAnalyticsEvent(
  eventName: "enquiry_submitted" | "whatsapp_clicked",
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (getConsentPreference() !== "accepted") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}

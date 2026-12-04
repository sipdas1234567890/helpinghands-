"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import {
  CONSENT_STORAGE_KEY,
  type ConsentPreference,
} from "@/lib/analytics";

const CONSENT_EVENT = "hh-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  return window.localStorage.getItem(CONSENT_STORAGE_KEY);
}

function getServerSnapshot(): string {
  return "ssr_hidden";
}

export function CookieConsentBanner() {
  const storedPreference = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (storedPreference !== null) return null;

  const choose = (pref: ConsentPreference) => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, pref);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <aside
      aria-label="Privacy and cookie preferences"
      className="glass-card fixed bottom-4 right-4 left-4 z-50 mx-auto max-w-md p-4 shadow-2xl shadow-black/80 sm:left-auto"
    >
      <div className="flex items-start gap-3">
        <Shield className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.6] text-[#C084FC]" />
        <div className="flex-1">
          <p className="text-sm font-medium text-[#F8FAFC]">Privacy &amp; Analytics Notice</p>
          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
            Helping Hands uses essential session cookies for security and optional analytics to
            measure enquiry and pilot routes. Read our{" "}
            <Link href="/privacy-policy" className="text-[#C084FC] underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="min-h-[38px] rounded-lg bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#A855F7]"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => choose("essential_only")}
              className="min-h-[38px] rounded-lg border border-white/15 bg-[#13131A] px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-white/30"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

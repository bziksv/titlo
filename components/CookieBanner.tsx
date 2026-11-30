"use client";

import { useEffect, useState } from "react";
import { CookieLegalNotice } from "@/components/CookieLegalNotice";
import { acceptCookieConsent, hasCookieConsent } from "@/lib/cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasCookieConsent()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Уведомление о cookies"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CookieLegalNotice className="text-sm leading-relaxed text-slate-600" />
        <button
          type="button"
          className="shrink-0 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          onClick={() => {
            acceptCookieConsent();
            setVisible(false);
          }}
        >
          Принять
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { useI18n } from "@/components/locale-provider";

const KEY = "kookree-analytics-consent";

export function ConsentBanner() {
  const { t } = useI18n();
  const [choice, setChoice] = useState<"unknown" | "yes" | "no">("unknown");

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY);
    if (stored === "yes" || stored === "no") setChoice(stored);
  }, []);

  function decide(value: "yes" | "no") {
    window.localStorage.setItem(KEY, value);
    setChoice(value);
  }

  return (
    <>
      {choice === "yes" ? <Analytics /> : null}
      {choice === "unknown" ? (
        <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-black/10 bg-white p-4 shadow-[0_-12px_40px_rgba(0,0,0,0.08)]">
          <div className="container-site flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-charcoal">
              {t.cookie.body}{" "}
              <a href="/privacy" className="font-semibold text-periwinkle">
                {t.cookie.privacy}
              </a>
              .
            </p>
            <div className="flex gap-2">
              <button type="button" className="btn btn-outline" onClick={() => decide("no")}>
                {t.cookie.decline}
              </button>
              <button type="button" className="btn btn-dark" onClick={() => decide("yes")}>
                {t.cookie.accept}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

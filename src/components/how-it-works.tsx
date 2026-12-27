"use client";

import { useState } from "react";
import { useI18n } from "@/components/locale-provider";

export function HowItWorks() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const steps = t.how.steps;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-3">
        {steps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            onClick={() => setActive(index)}
            className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
              active === index ? "border-periwinkle bg-white shadow-sm" : "border-black/10 bg-white/60 hover:bg-white"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-periwinkle">
              {t.how.step} {index + 1}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-[28px] bg-ink p-6 text-white">
        <div className="grid-fade absolute inset-0 opacity-70" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bird">{t.how.flow}</p>
          <div className="mt-6 grid gap-3">
            {t.how.pipeline.map((label, index) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold ${
                    index <= active ? "border-bird bg-bird text-ink" : "border-white/15 text-white/50"
                  }`}
                >
                  {index + 1}
                </div>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <p className="text-sm font-medium">{label}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-periwinkle-2 transition-all duration-500"
                      style={{ width: index < active ? "100%" : index === active ? "72%" : "8%" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-white/65">{steps[active].body}</p>
        </div>
      </div>
    </div>
  );
}

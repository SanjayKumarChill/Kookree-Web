"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/components/locale-provider";
import { formatMessage } from "@/messages";

export function RoiCalculator() {
  const { locale, t } = useI18n();
  const [cameras, setCameras] = useState(48);
  const [hours, setHours] = useState(20);

  const result = useMemo(() => {
    const weeklySaved = hours * 0.95;
    const annualSaved = weeklySaved * 52;
    const reviewLoad = Math.max(hours, cameras * 0.35);
    const automatedHours = reviewLoad * 0.9;
    return {
      weeklySaved: weeklySaved.toFixed(1),
      annualSaved: Math.round(annualSaved).toLocaleString(locale === "zh" ? "zh-CN" : "en-SG"),
      reviewLoad: reviewLoad.toFixed(1),
      automatedHours: automatedHours.toFixed(1),
    };
  }, [cameras, hours, locale]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="card-light rounded-[28px] p-6">
        <label className="block text-sm font-medium" htmlFor="cameras">
          {t.roi.cameras} {cameras}
        </label>
        <input
          id="cameras"
          type="range"
          min={4}
          max={400}
          value={cameras}
          onChange={(event) => setCameras(Number(event.target.value))}
          className="mt-3 w-full accent-periwinkle"
        />
        <label className="mt-6 block text-sm font-medium" htmlFor="hours">
          {t.roi.hours} {hours}
        </label>
        <input
          id="hours"
          type="range"
          min={2}
          max={80}
          value={hours}
          onChange={(event) => setHours(Number(event.target.value))}
          className="mt-3 w-full accent-periwinkle"
        />
        <p className="mt-5 text-xs leading-5 text-muted">{t.roi.note}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[24px] bg-ink p-5 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-white/45">{t.roi.week}</p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em]">{result.weeklySaved}</p>
          <p className="mt-2 text-xs text-white/55">{t.roi.weekNote}</p>
        </div>
        <div className="rounded-[24px] bg-ink p-5 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-white/45">{t.roi.year}</p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em]">{result.annualSaved}</p>
          <p className="mt-2 text-xs text-white/55">{t.roi.yearNote}</p>
        </div>
        <div className="rounded-[24px] bg-ink p-5 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-white/45">{t.roi.detection}</p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em]">10×</p>
          <p className="mt-2 text-xs text-white/55">{t.roi.detectionNote}</p>
        </div>
        <div className="rounded-[24px] bg-ink p-5 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-white/45">{t.roi.automation}</p>
          <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em]">90%</p>
          <p className="mt-2 text-xs text-white/55">
            {formatMessage(t.roi.automationNote, {
              cameras,
              load: result.reviewLoad,
              auto: result.automatedHours,
            })}
          </p>
        </div>
      </div>
    </div>
  );
}

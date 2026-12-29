"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/components/locale-provider";

function localizeTime(timestamp: string, locale: string) {
  if (locale !== "zh") return timestamp;
  return timestamp
    .replace(" Mon ", " 周一 ")
    .replace(" Tue ", " 周二 ")
    .replace(" Wed ", " 周三 ")
    .replace(" Thu ", " 周四 ")
    .replace(" Fri ", " 周五 ");
}

const channels = ["WhatsApp", "Email", "Push"] as const;

export function AlertBuilder() {
  const { locale, t } = useI18n();
  const rules = t.alerts.rules;
  const [ruleIndex, setRuleIndex] = useState(0);
  const [enabled, setEnabled] = useState(true);
  const [selected, setSelected] = useState<string[]>(["WhatsApp", "Email"]);
  const [fired, setFired] = useState(false);
  const rule = rules[ruleIndex] ?? rules[0];

  const preview = useMemo(
    () => ({
      camera: ruleIndex === 1 ? "CAM-04" : ruleIndex === 2 ? "CAM-18" : "CAM-11",
      time: localizeTime(
        ruleIndex === 1 ? "18-09-2026 Fri 16:05:52" : ruleIndex === 2 ? "15-09-2026 Tue 11:02:24" : "14-09-2026 Mon 10:08:29",
        locale,
      ),
      summary: rule,
    }),
    [locale, rule, ruleIndex],
  );

  function toggleChannel(channel: string) {
    setFired(false);
    setSelected((current) =>
      current.includes(channel) ? current.filter((item) => item !== channel) : [...current, channel],
    );
  }

  function fire() {
    setFired(false);
    window.setTimeout(() => setFired(true), 450);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card-light rounded-[28px] p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{t.alerts.rule}</h3>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() => {
              setEnabled((value) => !value);
              setFired(false);
            }}
            className={`relative h-11 w-14 rounded-full ${enabled ? "bg-periwinkle" : "bg-mist"}`}
          >
            <span className={`absolute top-1.5 h-8 w-8 rounded-full bg-white transition ${enabled ? "left-5" : "left-1.5"}`} />
            <span className="sr-only">{t.alerts.enable}</span>
          </button>
        </div>
        <div className="mt-4 space-y-2">
          {rules.map((item, index) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setRuleIndex(index);
                setFired(false);
              }}
              className={`w-full rounded-2xl border px-4 py-3 text-left text-sm ${
                ruleIndex === index ? "border-periwinkle bg-periwinkle/5" : "border-black/10"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm font-medium">{t.alerts.notify}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {channels.map((channel) => {
            const on = selected.includes(channel);
            return (
              <button
                key={channel}
                type="button"
                aria-pressed={on}
                onClick={() => toggleChannel(channel)}
                className={`rounded-full border px-3 py-2 text-xs font-semibold ${
                  on ? "border-charcoal bg-charcoal text-white" : "border-black/10 text-muted"
                }`}
              >
                {t.alerts.channelNames[channel]}
              </button>
            );
          })}
        </div>
        <button type="button" className="btn btn-dark mt-6" onClick={fire} disabled={!enabled || selected.length === 0}>
          {t.alerts.preview}
        </button>
        <p className="mt-4 text-sm leading-6 text-muted">{t.alerts.note}</p>
      </div>
      <div className="rounded-[28px] bg-ink p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bird">{t.alerts.live}</p>
        <div className={`mt-5 rounded-2xl border p-4 ${fired ? "border-bird/40 bg-bird/10" : "border-white/10 bg-white/[0.03]"}`}>
          <p className="text-sm text-white/55">{enabled ? t.alerts.armed : t.alerts.paused}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">
            {fired ? t.alerts.fired : t.alerts.waiting}
          </h3>
          <dl className="mt-4 space-y-2 text-sm text-white/75">
            <div className="flex justify-between gap-4">
              <dt>{t.alerts.camera}</dt>
              <dd>{preview.camera}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{t.alerts.timestamp}</dt>
              <dd>{preview.time}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{t.alerts.channels}</dt>
              <dd className="text-right">
                {selected.map((channel) => t.alerts.channelNames[channel as keyof typeof t.alerts.channelNames]).join(", ") || t.alerts.none}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-6 text-white/70">
            {t.alerts.snapshot} {fired ? preview.summary : t.alerts.pending}
          </p>
        </div>
      </div>
    </div>
  );
}

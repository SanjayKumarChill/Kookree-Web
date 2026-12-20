"use client";

import { useMemo, useState } from "react";

const rules = [
  "Person carrying backpack near restricted gate",
  "Fall detected in corridor",
  "Queue longer than 5 people",
];

const channels = ["WhatsApp", "Email", "VMS", "Webhook / Push"] as const;

export function AlertBuilder() {
  const [rule, setRule] = useState(rules[0]);
  const [enabled, setEnabled] = useState(true);
  const [selected, setSelected] = useState<string[]>(["WhatsApp", "Email"]);
  const [fired, setFired] = useState(false);

  const preview = useMemo(
    () => ({
      camera: rule.includes("Fall") ? "CAM-22" : rule.includes("Queue") ? "CAM-02" : "CAM-11",
      time: "18-09-2026 10:08:29",
      summary: rule,
    }),
    [rule],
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
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Alert rule</h3>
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
            <span
              className={`absolute top-1.5 h-8 w-8 rounded-full bg-white transition ${enabled ? "left-5" : "left-1.5"}`}
            />
            <span className="sr-only">Enable alert rule</span>
          </button>
        </div>
        <div className="mt-4 space-y-2">
          {rules.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setRule(item);
                setFired(false);
              }}
              className={`w-full rounded-2xl border px-4 py-3 text-left text-sm ${
                rule === item ? "border-periwinkle bg-periwinkle/5" : "border-black/10"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm font-medium">Notify via</p>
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
                {channel}
              </button>
            );
          })}
        </div>
        <button type="button" className="btn btn-dark mt-6" onClick={fire} disabled={!enabled || selected.length === 0}>
          Preview alert
        </button>
      </div>
      <div className="rounded-[28px] bg-ink p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bird">Live alert preview</p>
        <div className={`mt-5 rounded-2xl border p-4 ${fired ? "border-bird/40 bg-bird/10" : "border-white/10 bg-white/[0.03]"}`}>
          <p className="text-sm text-white/55">{enabled ? "Rule armed" : "Rule paused"}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">
            {fired ? "Alert fired" : "Waiting for a match"}
          </h3>
          <dl className="mt-4 space-y-2 text-sm text-white/75">
            <div className="flex justify-between gap-4">
              <dt>Camera</dt>
              <dd>{preview.camera}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Timestamp</dt>
              <dd>{preview.time}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Channels</dt>
              <dd className="text-right">{selected.join(", ") || "None selected"}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Snapshot summary: {fired ? preview.summary : "The preview will show the matched scene once the rule fires."}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { CameraScene } from "@/components/camera-scene";
import { useI18n } from "@/components/locale-provider";
import { searchClips } from "@/lib/demo";

export function HeroPreview() {
  const { locale, t } = useI18n();
  const query = t.preview.query;
  const [typed, setTyped] = useState("");
  const [ready, setReady] = useState(false);
  const results = searchClips(query, locale);
  const match = results[0];

  useEffect(() => {
    let index = 0;
    setTyped("");
    setReady(false);
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(query.slice(0, index));
      if (index >= query.length) {
        window.clearInterval(timer);
        window.setTimeout(() => setReady(true), 280);
      }
    }, 42);
    return () => window.clearInterval(timer);
  }, [query]);

  const cameras = [
    { scene: "gate" as const, label: t.preview.cameras.gate, id: "CAM-11" },
    { scene: "entrance" as const, label: t.preview.cameras.entry, id: "CAM-04" },
    { scene: "warehouse" as const, label: t.preview.cameras.lane, id: "CAM-07" },
    { scene: "counter" as const, label: t.preview.cameras.desk, id: "CAM-02" },
  ];

  return (
    <div className="card-dark overflow-hidden rounded-[28px]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-bird">{t.preview.live}</div>
        <div className="font-mono text-[11px] text-white/45">{t.preview.site}</div>
      </div>
      <div className="grid gap-4 p-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid grid-cols-2 gap-2">
          {cameras.map((camera) => {
            const matched = ready && match?.camera === camera.id;
            return (
              <div
                key={camera.id}
                className={`relative rounded-xl p-1 transition ${matched ? "bg-bird/15 ring-2 ring-bird" : ready ? "opacity-40" : ""}`}
              >
                <CameraScene scene={camera.scene} highlight={matched} label={camera.label} />
                {matched ? (
                  <span className="absolute right-3 top-3 rounded-full bg-bird px-2.5 py-1 text-xs font-semibold text-ink">
                    {t.preview.match}: {camera.id}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{t.preview.search}</p>
          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3 font-mono text-sm text-white">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-bird align-middle" />
          </div>
          <div className="mt-4 space-y-2">
            {ready && match ? (
              <div className="rounded-xl border border-bird/40 bg-bird/10 p-3">
                <p className="text-sm font-medium text-white">{match.title}</p>
                <p className="mt-1 font-mono text-[11px] text-white/70">
                  {t.preview.match}: {match.camera} · {match.location} · {match.timestamp}
                </p>
              </div>
            ) : null}
            {!ready ? <p className="text-sm text-white/45">{t.preview.scanning}</p> : null}
          </div>
          <p className="mt-4 text-xs leading-5 text-white/55">{t.preview.caption}</p>
        </div>
      </div>
    </div>
  );
}

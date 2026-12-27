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

  return (
    <div className="card-dark overflow-hidden rounded-[28px]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-white/70">
          <span className="live-dot" />
          {t.preview.live}
        </div>
        <div className="font-mono text-[11px] text-white/45">{t.preview.site}</div>
      </div>
      <div className="grid gap-4 p-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid grid-cols-2 gap-2">
          <CameraScene scene="gate" highlight label={t.preview.cameras.gate} />
          <CameraScene scene="entrance" label={t.preview.cameras.entry} />
          <CameraScene scene="warehouse" label={t.preview.cameras.lane} />
          <CameraScene scene="counter" label={t.preview.cameras.desk} />
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{t.preview.search}</p>
          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3 font-mono text-sm text-white">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-bird align-middle" />
          </div>
          <div className="mt-4 space-y-2">
            {(ready ? results : []).map((clip) => (
              <div key={clip.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{clip.title}</p>
                    <p className="mt-1 font-mono text-[11px] text-white/50">
                      {clip.camera} · {clip.timestamp}
                    </p>
                  </div>
                  <span className="rounded-full bg-bird/15 px-2 py-1 text-xs font-semibold text-bird">
                    {clip.confidence}%
                  </span>
                </div>
              </div>
            ))}
            {!ready ? <p className="text-sm text-white/45">{t.preview.scanning}</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

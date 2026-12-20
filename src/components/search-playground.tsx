"use client";

import { FormEvent, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CameraScene } from "@/components/camera-scene";
import { incidentSummary, presetQueries, searchClips } from "@/lib/demo";

export function SearchPlayground() {
  const [query, setQuery] = useState<string>(presetQueries[0]);
  const [submitted, setSubmitted] = useState<string>(presetQueries[0]);
  const [scanning, setScanning] = useState(false);

  const results = useMemo(() => searchClips(submitted), [submitted]);
  const summary = useMemo(() => incidentSummary(submitted, results), [submitted, results]);

  function runSearch(next: string) {
    const value = next.trim();
    if (!value) return;
    setQuery(value);
    setScanning(true);
    window.setTimeout(() => {
      setSubmitted(value);
      setScanning(false);
    }, 700);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    runSearch(query);
  }

  return (
    <div className="card-dark overflow-hidden rounded-[28px]">
      <div className="border-b border-white/10 px-5 py-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bird">Interactive playground</p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-white">
          Search footage the way you would describe it
        </h3>
      </div>
      <div className="grid gap-6 p-5 lg:grid-cols-[0.9fr_1.1fr] lg:p-6">
        <div>
          <form onSubmit={onSubmit} className="flex gap-2">
            <label className="sr-only" htmlFor="demo-query">
              Search query
            </label>
            <input
              id="demo-query"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-12 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-white/35"
              placeholder="Describe the moment you need"
            />
            <button type="submit" className="btn btn-primary px-4" aria-label="Run search">
              <Search size={16} />
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {presetQueries.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => runSearch(preset)}
                className={`rounded-full border px-3 py-2 text-left text-xs ${
                  submitted === preset
                    ? "border-bird/50 bg-bird/10 text-bird"
                    : "border-white/10 text-white/70 hover:border-white/25 hover:text-white"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">AI incident summary</p>
            <p className="mt-2 text-sm leading-6 text-white/75">{scanning ? "Sensemaker is scanning indexed clips…" : summary}</p>
          </div>
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-[11px] text-white/45">
              <span>Timeline</span>
              <span>{scanning ? "Scanning" : "Matches marked"}</span>
            </div>
            <div className="relative h-2 rounded-full bg-white/10">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-periwinkle"
                style={{ width: scanning ? "42%" : "100%", transition: "width 700ms ease" }}
              />
              {results.map((clip, index) => (
                <span
                  key={clip.id}
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bird"
                  style={{ left: `${18 + index * 22}%` }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(scanning ? [] : results).map((clip) => (
            <article key={clip.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <CameraScene scene={clip.scene} highlight label={`${clip.camera} · ${clip.location}`} />
              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-medium text-white">{clip.title}</h4>
                  <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-xs font-semibold text-emerald-300">
                    {clip.confidence}%
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] text-white/50">{clip.timestamp}</p>
              </div>
            </article>
          ))}
          {!scanning && results.length === 0 ? (
            <p className="text-sm text-white/55 sm:col-span-2">No matches. Try one of the preset prompts.</p>
          ) : null}
          {scanning ? <p className="text-sm text-white/55 sm:col-span-2">Filtering camera cards…</p> : null}
        </div>
      </div>
    </div>
  );
}

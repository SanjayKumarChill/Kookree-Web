"use client";

import { useI18n } from "@/components/locale-provider";

export function Comparison() {
  const { t } = useI18n();

  return (
    <div className="min-w-[560px] overflow-hidden rounded-[28px] border border-black/10 bg-white">
      <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-black/10 bg-paper-2 text-sm font-semibold">
        <div className="px-4 py-4">{t.compare.question}</div>
        <div className="px-4 py-4">{t.compare.legacy}</div>
        <div className="px-4 py-4 text-periwinkle">{t.compare.sensemaker}</div>
      </div>
      {t.compare.rows.map((row) => (
        <div key={row[0]} className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-black/8 text-sm last:border-b-0">
          <div className="px-4 py-4 font-medium">{row[0]}</div>
          <div className="px-4 py-4 text-muted">{row[1]}</div>
          <div className="px-4 py-4">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

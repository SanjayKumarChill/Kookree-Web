"use client";

export function LanguageTabs({
  value,
  onChange,
}: {
  value: "en" | "zh";
  onChange: (value: "en" | "zh") => void;
}) {
  return (
    <div className="flex gap-2" role="tablist" aria-label="Content language">
      <button
        type="button"
        role="tab"
        aria-selected={value === "en"}
        className={`rounded-full px-4 py-2 text-sm font-semibold ${value === "en" ? "bg-charcoal text-white" : "bg-paper text-charcoal"}`}
        onClick={() => onChange("en")}
      >
        English
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={value === "zh"}
        className={`rounded-full px-4 py-2 text-sm font-semibold ${value === "zh" ? "bg-charcoal text-white" : "bg-paper text-charcoal"}`}
        onClick={() => onChange("zh")}
      >
        中文
      </button>
    </div>
  );
}

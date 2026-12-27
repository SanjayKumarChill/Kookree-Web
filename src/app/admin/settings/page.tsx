"use client";

import { useEffect, useState } from "react";
import { LanguageTabs } from "@/components/admin/language-tabs";
import { NoticeBanner } from "@/components/admin/notice";
import { useUnsavedWarning } from "@/components/admin/use-unsaved";
import { loadSettings, saveSettings } from "@/lib/admin-data";
import type { SiteSettings } from "@/lib/content";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saved, setSaved] = useState("");
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [lang, setLang] = useState<"en" | "zh">("en");
  useUnsavedWarning(Boolean(settings) && JSON.stringify(settings) !== saved);

  useEffect(() => {
    loadSettings()
      .then((value) => {
        setSettings(value);
        setSaved(JSON.stringify(value));
      })
      .catch(() => setNotice({ tone: "error", text: "Settings could not be loaded." }));
  }, []);

  if (!settings) return <NoticeBanner notice={notice ?? { tone: "error", text: "Loading settings…" }} />;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-4xl font-semibold tracking-[-0.04em]">Settings</h1>
        <p className="mt-2 text-sm text-muted">These details appear in the website footer, contact page, and homepage figures.</p>
      </div>
      <NoticeBanner notice={notice} />
      <section className="space-y-4 rounded-[28px] bg-white p-5">
        <Field label="Contact email" hint="Shown on the website and used for visitor replies." value={settings.contactEmail} onChange={(contactEmail) => setSettings({ ...settings, contactEmail })} />
        <Field label="Phone" hint="Include the country code, for example +65 8833 3210." value={settings.phone} onChange={(phone) => setSettings({ ...settings, phone })} />
        <LanguageTabs value={lang} onChange={setLang} />
        {lang === "en" ? (
          <Field label="Address" hint="Office address shown on the contact page and footer." value={settings.address} onChange={(address) => setSettings({ ...settings, address })} />
        ) : (
          <Field label="Chinese address" hint="Optional. Shown on the Chinese contact page and footer." value={settings.addressZh ?? ""} onChange={(addressZh) => setSettings({ ...settings, addressZh })} />
        )}
        <Field label="LinkedIn link" hint="Full web address of the company LinkedIn page." value={settings.linkedinUrl} onChange={(linkedinUrl) => setSettings({ ...settings, linkedinUrl })} />
        <Field label="Booking link" hint="Optional. Paste a Calendly or similar booking page. Leave blank to use the demo form only." value={settings.bookingUrl} onChange={(bookingUrl) => setSettings({ ...settings, bookingUrl })} />
        <Field label="Notification email" hint="New website enquiries are emailed to this address when email sending is connected." value={settings.notifyEmail} onChange={(notifyEmail) => setSettings({ ...settings, notifyEmail })} />
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Homepage figures</h2>
          {(lang === "zh" ? settings.metricsZh ?? settings.metrics : settings.metrics).map((metric, index) => (
            <div key={index} className="rounded-[20px] bg-paper p-4">
              <Field
                label={`Figure ${index + 1}`}
                hint="The large number, for example 10×."
                value={metric.value}
                onChange={(value) => {
                  if (lang === "zh") {
                    const metricsZh = settings.metricsZh.map((item, itemIndex) => (itemIndex === index ? { ...item, value } : item));
                    setSettings({ ...settings, metricsZh });
                    return;
                  }
                  const metrics = settings.metrics.map((item, itemIndex) => (itemIndex === index ? { ...item, value } : item));
                  setSettings({ ...settings, metrics });
                }}
              />
              <div className="mt-3">
                <Field
                  label={lang === "zh" ? "Chinese label" : "Label"}
                  hint="What the figure means."
                  value={metric.label}
                  onChange={(label) => {
                    if (lang === "zh") {
                      const metricsZh = settings.metricsZh.map((item, itemIndex) => (itemIndex === index ? { ...item, label } : item));
                      setSettings({ ...settings, metricsZh });
                      return;
                    }
                    const metrics = settings.metrics.map((item, itemIndex) => (itemIndex === index ? { ...item, label } : item));
                    setSettings({ ...settings, metrics });
                  }}
                />
              </div>
              <div className="mt-3">
                <Field
                  label={lang === "zh" ? "Chinese source note" : "Source note"}
                  hint="A short explanation visitors can read under the figure."
                  value={metric.note}
                  onChange={(note) => {
                    if (lang === "zh") {
                      const metricsZh = settings.metricsZh.map((item, itemIndex) => (itemIndex === index ? { ...item, note } : item));
                      setSettings({ ...settings, metricsZh });
                      return;
                    }
                    const metrics = settings.metrics.map((item, itemIndex) => (itemIndex === index ? { ...item, note } : item));
                    setSettings({ ...settings, metrics });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-dark"
          onClick={async () => {
            try {
              const next = await saveSettings(settings);
              setSaved(JSON.stringify(next));
              setNotice({ tone: "success", text: "Settings saved." });
            } catch {
              setNotice({ tone: "error", text: "Settings could not be saved." });
            }
          }}
        >
          Save settings
        </button>
      </section>
    </div>
  );
}

function Field({ label, hint, value, onChange }: { label: string; hint: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="mt-1 block text-sm font-normal text-muted">{hint}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 min-h-12 w-full rounded-2xl border border-black/10 px-3 text-sm font-normal" />
    </label>
  );
}

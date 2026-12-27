"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { Honeypot, TurnstileField } from "@/components/enquiry-fields";
import { useI18n } from "@/components/locale-provider";
import { company } from "@/lib/site";
import { formatMessage, getMessages, type Messages } from "@/messages";

type FormState = {
  name: string;
  email: string;
  company: string;
  industry: string;
  cameras: string;
  deployment: string;
  useCase: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  company: "",
  industry: "",
  cameras: "",
  deployment: "",
  useCase: "",
};

function upcomingSlots(locale: "en" | "zh") {
  const slots: { id: string; label: string }[] = [];
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  while (slots.length < 12) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day === 0 || day === 6) continue;
    for (const time of ["10:00", "14:00", "16:00"]) {
      if (slots.length >= 12) break;
      const label = `${date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-SG", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })} · ${time} ${locale === "zh" ? "新加坡时间" : "SGT"}`;
      slots.push({ id: `${date.toISOString().slice(0, 10)}-${time}`, label });
    }
  }
  return slots;
}

function apiError(message: string | undefined, t: Messages, fallback: string) {
  if (!message) return fallback;
  const english = getMessages("en").api;
  if (message === english.wait) return t.api.wait;
  if (message === english.check) return t.api.check;
  if (message === english.spam) return t.api.spam;
  if (message === english.save) return t.api.save;
  return message;
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function DemoForm({ contactEmail = company.email }: { contactEmail?: string }) {
  const { locale, t } = useI18n();
  const slots = useMemo(() => upcomingSlots(locale), [locale]);
  const successRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [slot, setSlot] = useState(slots[0]?.id ?? "");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ready" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fallbackEmail, setFallbackEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = t.form.nameError;
    if (!validEmail(form.email.trim())) nextErrors.email = t.form.emailError;
    if (!form.company.trim()) nextErrors.company = t.form.companyError;
    if (!form.industry) nextErrors.industry = t.form.industryError;
    if (!form.cameras) nextErrors.cameras = t.form.camerasError;
    if (!form.deployment) nextErrors.deployment = t.form.deploymentError;
    if (!form.useCase.trim()) nextErrors.useCase = t.form.useCaseError;
    setErrors(nextErrors);
    const firstError = (["name", "email", "company", "industry", "cameras", "deployment", "useCase"] as const).find(
      (key) => nextErrors[key],
    );
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    const chosen = slots.find((item) => item.id === slot);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "demo",
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          industry: form.industry,
          cameras: form.cameras,
          deployment: form.deployment,
          useCase: form.useCase.trim(),
          message: form.useCase.trim(),
          slot: chosen?.label ?? "",
          companyWebsite: honeypot,
          turnstileToken,
        }),
      });
      const result = (await response.json()) as { error?: string; stored?: boolean; emailed?: boolean; fallbackEmail?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(apiError(result.error, t, t.form.sendError));
        return;
      }
      if (!result.stored && !result.emailed) setFallbackEmail(result.fallbackEmail || contactEmail);
      setStatus("ready");
      window.setTimeout(() => successRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch {
      setStatus("error");
      setMessage(formatMessage(t.form.sendErrorEmail, { email: contactEmail }));
    }
  }

  if (status === "ready") {
    return (
      <div ref={successRef} className="card-light scroll-mt-28 rounded-[28px] p-6">
        <h2 className="font-display text-2xl font-semibold">{t.form.successTitle}</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          {formatMessage(t.form.successBody, { email: form.email, phone: company.phone })}
        </p>
        {fallbackEmail ? (
          <p className="mt-3 text-sm leading-6 text-muted">
            {t.form.fallback}{" "}
            <a className="font-semibold text-periwinkle" href={`mailto:${fallbackEmail}`}>
              {fallbackEmail}
            </a>
            .
          </p>
        ) : null}
        <button type="button" className="btn btn-outline mt-5" onClick={() => setStatus("idle")}>
          {t.form.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-light relative rounded-[28px] p-6" noValidate>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label={t.form.name} value={form.name} error={errors.name} onChange={(value) => update("name", value)} autoComplete="name" />
        <Field id="email" label={t.form.email} type="email" value={form.email} error={errors.email} onChange={(value) => update("email", value)} autoComplete="email" />
        <Field id="company" label={t.form.company} value={form.company} error={errors.company} onChange={(value) => update("company", value)} autoComplete="organization" />
        <Select id="industry" label={t.form.industry} placeholder={t.form.select} value={form.industry} error={errors.industry} options={[...t.form.industries]} onChange={(value) => update("industry", value)} />
        <Select id="cameras" label={t.form.cameras} placeholder={t.form.select} value={form.cameras} error={errors.cameras} options={[...t.form.cameraRanges]} onChange={(value) => update("cameras", value)} />
        <Select id="deployment" label={t.form.deployment} placeholder={t.form.select} value={form.deployment} error={errors.deployment} options={[...t.form.deployments]} onChange={(value) => update("deployment", value)} />
      </div>
      <label className="mt-4 block text-sm font-medium" htmlFor="useCase">
        {t.form.useCase}
      </label>
      <textarea
        id="useCase"
        value={form.useCase}
        onChange={(event) => update("useCase", event.target.value)}
        rows={4}
        aria-invalid={Boolean(errors.useCase)}
        className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-3 py-3 text-sm"
        placeholder={t.form.useCasePlaceholder}
      />
      {errors.useCase ? <p className="mt-1 text-sm text-ember">{errors.useCase}</p> : null}
      <fieldset className="mt-5">
        <legend className="text-sm font-medium">{t.form.slot}</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {slots.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSlot(item.id)}
              className={`rounded-2xl border px-3 py-3 text-left text-sm ${
                slot === item.id ? "border-periwinkle bg-periwinkle/5" : "border-black/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>
      <TurnstileField onToken={setTurnstileToken} />
      {status === "error" ? <p className="mt-4 text-sm text-ember">{message}</p> : null}
      <button type="submit" className="btn btn-dark mt-6" disabled={status === "sending"}>
        {status === "sending" ? t.form.sending : t.form.send}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-medium" htmlFor={id}>
      {label}
      <input
        id={id}
        value={value}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-2xl border border-black/10 bg-white px-3 text-sm"
      />
      {error ? <span className="mt-1 block text-sm font-normal text-ember">{error}</span> : null}
    </label>
  );
}

function Select({
  id,
  label,
  value,
  error,
  options,
  placeholder,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  options: string[];
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-medium" htmlFor={id}>
      {label}
      <select
        id={id}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-2xl border border-black/10 bg-white px-3 text-sm"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="mt-1 block text-sm font-normal text-ember">{error}</span> : null}
    </label>
  );
}

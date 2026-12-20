"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { company } from "@/lib/site";

const industries = [
  "Security and surveillance",
  "Government and public safety",
  "Defence and maritime",
  "Aviation and MRO",
  "Healthcare and elder care",
  "F&B and retail",
  "Smart facilities",
  "Other",
];

const cameraRanges = ["1–16", "17–64", "65–200", "200+"];
const deployments = ["On-premise", "Edge", "Cloud", "Hybrid"];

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

function upcomingSlots() {
  const slots: { id: string; label: string }[] = [];
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  while (slots.length < 12) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day === 0 || day === 6) continue;
    for (const time of ["10:00", "14:00", "16:00"]) {
      if (slots.length >= 12) break;
      const label = `${date.toLocaleDateString("en-SG", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })} · ${time} SGT`;
      slots.push({ id: `${date.toISOString().slice(0, 10)}-${time}`, label });
    }
  }
  return slots;
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function DemoForm() {
  const slots = useMemo(() => upcomingSlots(), []);
  const successRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [slot, setSlot] = useState(slots[0]?.id ?? "");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "ready">("idle");
  const [mailto, setMailto] = useState("");
  const [summary, setSummary] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Enter your name.";
    if (!validEmail(form.email.trim())) nextErrors.email = "Enter a valid work email.";
    if (!form.company.trim()) nextErrors.company = "Enter your company.";
    if (!form.industry) nextErrors.industry = "Select an industry.";
    if (!form.cameras) nextErrors.cameras = "Select a camera range.";
    if (!form.deployment) nextErrors.deployment = "Select a deployment preference.";
    if (!form.useCase.trim()) nextErrors.useCase = "Describe the use case.";
    setErrors(nextErrors);
    const firstError = (["name", "email", "company", "industry", "cameras", "deployment", "useCase"] as const).find(
      (key) => nextErrors[key],
    );
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    const chosen = slots.find((item) => item.id === slot);
    if (!chosen) return;

    const body = [
      `Name: ${form.name.trim()}`,
      `Work email: ${form.email.trim()}`,
      `Company: ${form.company.trim()}`,
      `Industry: ${form.industry}`,
      `Camera count: ${form.cameras}`,
      `Deployment: ${form.deployment}`,
      `Preferred slot: ${chosen.label}`,
      "",
      "Use case:",
      form.useCase.trim(),
    ].join("\n");

    setSummary(body);
    setMailto(`mailto:${company.email}?subject=${encodeURIComponent("Sensemaker demo request")}&body=${encodeURIComponent(body)}`);
    setStatus("ready");
    window.setTimeout(() => successRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  if (status === "ready") {
    return (
      <div ref={successRef} className="card-light scroll-mt-28 rounded-[28px] p-6">
        <h2 className="font-display text-2xl font-semibold">Demo request prepared</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Your details are ready to send to {company.email}. Open the email draft to deliver the request to the Kookree
          team. You can also call {company.phone}.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-2xl bg-paper-2 p-4 text-xs leading-5 whitespace-pre-wrap">{summary}</pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="btn btn-dark" href={mailto}>
            Send via email
          </a>
          <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>
            Edit request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-light rounded-[28px] p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" value={form.name} error={errors.name} onChange={(value) => update("name", value)} autoComplete="name" />
        <Field
          id="email"
          label="Work email"
          type="email"
          value={form.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
          autoComplete="email"
        />
        <Field
          id="company"
          label="Company"
          value={form.company}
          error={errors.company}
          onChange={(value) => update("company", value)}
          autoComplete="organization"
        />
        <Select id="industry" label="Industry" value={form.industry} error={errors.industry} options={industries} onChange={(value) => update("industry", value)} />
        <Select id="cameras" label="Camera count" value={form.cameras} error={errors.cameras} options={cameraRanges} onChange={(value) => update("cameras", value)} />
        <Select
          id="deployment"
          label="Deployment preference"
          value={form.deployment}
          error={errors.deployment}
          options={deployments}
          onChange={(value) => update("deployment", value)}
        />
      </div>
      <label className="mt-4 block text-sm font-medium" htmlFor="useCase">
        Use case
      </label>
      <textarea
        id="useCase"
        value={form.useCase}
        onChange={(event) => update("useCase", event.target.value)}
        rows={4}
        aria-invalid={Boolean(errors.useCase)}
        className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-3 py-3 text-sm"
        placeholder="What should Sensemaker find, alert on, or summarise?"
      />
      {errors.useCase ? <p className="mt-1 text-sm text-ember">{errors.useCase}</p> : null}
      <fieldset className="mt-5">
        <legend className="text-sm font-medium">Preferred demo slot</legend>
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
      <button type="submit" className="btn btn-dark mt-6">
        Prepare demo request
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  options: string[];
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
        <option value="">Select</option>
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

"use client";

import { FormEvent, useState } from "react";
import { Honeypot, TurnstileField } from "@/components/enquiry-fields";

export function ContactForm({ contactEmail }: { contactEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ready" | "error">("idle");
  const [error, setError] = useState("");
  const [fallbackEmail, setFallbackEmail] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 8) {
      setStatus("error");
      setError("Please enter your name, a valid email, and a short message.");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          message: message.trim(),
          companyWebsite: honeypot,
          turnstileToken,
        }),
      });
      const result = (await response.json()) as { error?: string; stored?: boolean; emailed?: boolean; fallbackEmail?: string };
      if (!response.ok) {
        setStatus("error");
        setError(result.error || `Please email ${contactEmail}.`);
        return;
      }
      if (!result.stored && !result.emailed) setFallbackEmail(result.fallbackEmail || contactEmail);
      setStatus("ready");
    } catch {
      setStatus("error");
      setError(`The message could not be sent. Please email ${contactEmail}.`);
    }
  }

  if (status === "ready") {
    return (
      <div className="card-light rounded-[28px] p-6">
        <h2 className="font-display text-2xl font-semibold">Message received</h2>
        <p className="mt-3 text-sm leading-6 text-muted">Thank you. We will reply to {email}.</p>
        {fallbackEmail ? (
          <p className="mt-3 text-sm leading-6 text-muted">
            Please also send the message to{" "}
            <a className="font-semibold text-periwinkle" href={`mailto:${fallbackEmail}`}>
              {fallbackEmail}
            </a>
            .
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-light relative rounded-[28px] p-6" noValidate>
      <h2 className="font-display text-2xl font-semibold">Send a message</h2>
      <p className="mt-2 text-sm text-muted">For a general question, rather than a demo booking.</p>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <label className="mt-4 block text-sm font-medium">
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 min-h-11 w-full rounded-2xl border border-black/10 px-3 text-sm" />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Email
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 min-h-11 w-full rounded-2xl border border-black/10 px-3 text-sm" />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Organisation
        <input value={company} onChange={(event) => setCompany(event.target.value)} className="mt-2 min-h-11 w-full rounded-2xl border border-black/10 px-3 text-sm" />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Message
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} className="mt-2 w-full rounded-2xl border border-black/10 px-3 py-3 text-sm" />
      </label>
      <TurnstileField onToken={setTurnstileToken} />
      {status === "error" ? <p className="mt-3 text-sm text-ember">{error}</p> : null}
      <button type="submit" className="btn btn-dark mt-5" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

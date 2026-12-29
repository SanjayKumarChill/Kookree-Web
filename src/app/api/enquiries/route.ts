import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSettings } from "@/lib/content";
import { getServiceSupabase } from "@/lib/supabase/admin";

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Please wait a few minutes before sending another message." }, { status: 429 });
  }

  const body = (await request.json()) as Record<string, string>;
  if (body.companyWebsite) {
    return NextResponse.json({ ok: true });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const kind = body.kind === "careers" ? "careers" : "contact";

  if (body.kind === "demo") {
    return NextResponse.json({ error: "Please check your name, email, organisation, and message." }, { status: 400 });
  }

  if (!name || !validEmail(email) || !company || message.length < 8) {
    return NextResponse.json({ error: "Please check your name, email, organisation, and message." }, { status: 400 });
  }

  const turnstileOk = await verifyTurnstile(body.turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json({ error: "Please complete the spam check and try again." }, { status: 400 });
  }

  const settings = await getSettings();
  const supabase = getServiceSupabase();
  if (supabase) {
    const { error } = await supabase.from("enquiries").insert({
      kind,
      name,
      email,
      company,
      phone: body.phone?.trim() ?? "",
      message,
      payload: body,
      status: "new",
    });
    if (error) {
      return NextResponse.json({ error: "The message could not be saved. Please email us directly." }, { status: 500 });
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL?.trim() || "Kookree Website <noreply@kookree.ai>",
        to: settings.notifyEmail,
        replyTo: email,
        subject: `Website enquiry from ${name}`,
        text: [
          `Type: ${kind}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company}`,
          `Phone: ${body.phone ?? ""}`,
          "",
          message,
        ].join("\n"),
      });
    } catch {
      // The enquiry is already stored. Email is best-effort.
    }
  }

  return NextResponse.json({
    ok: true,
    stored: Boolean(supabase),
    emailed: Boolean(resendKey),
    fallbackEmail: settings.contactEmail,
  });
}

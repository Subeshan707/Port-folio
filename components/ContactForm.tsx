"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error" | "unavailable" | "limited" | "links";

const field =
  "w-full border-0 border-b border-paper/25 bg-transparent py-3 text-lg text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-signal-light";

/**
 * FormSubmit (https://formsubmit.co) forwards submissions to the activated inbox.
 * The random-looking ID comes from FormSubmit's activation email and stands in for the
 * email address, so the address isn't exposed in the form endpoint.
 */
const FORMSUBMIT_ID = "d359b632fd2b36bf9b66ba92c91ea913";

async function sendViaFormSubmit(data: Record<string, string>): Promise<boolean> {
  // Prefer the private ID; fall back to the plain address if FormSubmit ever rejects it
  return (await postFormSubmit(FORMSUBMIT_ID, data)) || postFormSubmit(profile.email, data);
}

async function postFormSubmit(target: string, data: Record<string, string>): Promise<boolean> {
  const res = await fetch(`https://formsubmit.co/ajax/${target}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      Name: data.name,
      Email: data.email,
      Message: data.message,
      _subject: `New message from ${data.name} · subeshan.vercel.app`,
      _replyto: data.email,
      _template: "box",
      _captcha: "false",
      _honey: data.company ?? "",
    }),
  });
  if (!res.ok) return false;
  const json: { success?: string | boolean } = await res.json().catch(() => ({}));
  return json.success === true || json.success === "true";
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  // When the form appeared: the server ignores messages "written" in under 3 seconds (bots)
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const elapsed = Date.now() - shownAt.current;
    setStatus("sending");
    try {
      // 1) Own API route (Resend), used when RESEND_API_KEY is configured on Vercel
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed }),
      });
      let ok = res.ok;
      // 2) Not configured: deliver through FormSubmit straight from the browser (no keys needed)
      if (res.status === 503) ok = elapsed < 3000 || (await sendViaFormSubmit(data));

      if (ok) {
        form.reset();
        setStatus("sent");
      } else if (res.status === 429) {
        setStatus("limited");
      } else if (res.status === 400 && (await res.json().catch(() => ({}))).error === "too_many_links") {
        setStatus("links");
      } else {
        setStatus(res.status === 503 ? "unavailable" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate={false}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Your email</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Your email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea name="message" required maxLength={5000} rows={3} placeholder="Tell me about your idea…" className={`${field} resize-none`} />
      </label>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-signal-light px-8 py-4 font-sans font-medium text-xs uppercase tracking-widest text-ink transition-transform hover:scale-105 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message →"}
        </button>
        <p role="status" aria-live="polite" className="font-sans font-medium text-[11px] uppercase tracking-widest text-paper/60">
          {status === "sent" && "Thanks — I'll reply soon."}
          {status === "error" && "Something went wrong. Please try again."}
          {status === "limited" && "Too many messages. Please try again in a few minutes."}
          {status === "links" && "Please include fewer links."}
          {status === "unavailable" && (
            <>
              Couldn&apos;t send right now — email{" "}
              <a href={`mailto:${profile.email}`} className="text-signal-light underline">
                {profile.email}
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error" | "unavailable" | "limited" | "links";

const field =
  "mt-1.5 w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-base text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-orange-400 focus:bg-white/[0.07]";
const label = "block text-sm font-medium text-paper/80";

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
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
      </div>
      <label className={label}>
        Message
        <textarea name="message" required maxLength={5000} rows={5} placeholder="Tell me about your idea…" className={`${field} resize-y`} />
      </label>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-800 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-paper/70">
          {status === "sent" && "Thanks, your message was sent. I'll reply soon."}
          {status === "error" && "Something went wrong. Please try again."}
          {status === "limited" && "Too many messages. Please try again in a few minutes."}
          {status === "links" && "Please include fewer links."}
          {status === "unavailable" && (
            <>
              Couldn&apos;t send right now. Email{" "}
              <a href={`mailto:${profile.email}`} className="text-orange-400 underline">
                {profile.email}
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}

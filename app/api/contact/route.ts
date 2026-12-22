import { after } from "next/server";

// Sends contact-form messages by email through Resend (https://resend.com).
// Needs RESEND_API_KEY and CONTACT_TO_EMAIL; without them it answers 503 and the
// form tells the visitor to email directly, so the site works before it is configured.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 200, message: 5000 };

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Email in the site's style: paper background, ink type, orange accent. Table layout + inline CSS for mail clients. */
function emailHtml(name: string, email: string, message: string) {
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const body = esc(message).replace(/\r?\n/g, "<br>");
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5f6fa;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f6fa;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#141a2e;color:#f5f6fa;font-family:Helvetica,Arial,sans-serif;">
  <tr><td style="padding:28px 32px 0;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8b93a7;">
    Portfolio · New message
  </td></tr>
  <tr><td style="padding:14px 32px 0;font-size:34px;line-height:1.05;font-weight:bold;text-transform:uppercase;letter-spacing:-0.5px;">
    ${esc(name)}<span style="color:#8b8cf0;">.</span>
  </td></tr>
  <tr><td style="padding:10px 32px 0;">
    <a href="mailto:${esc(email)}" style="color:#8b8cf0;font-size:15px;text-decoration:none;">${esc(email)}</a>
  </td></tr>
  <tr><td style="padding:24px 32px 0;"><div style="height:1px;background:#2a3148;"></div></td></tr>
  <tr><td style="padding:24px 32px;font-size:17px;line-height:1.6;color:#f5f6fa;">${body}</td></tr>
  <tr><td style="padding:0 32px 32px;">
    <a href="mailto:${esc(email)}?subject=${encodeURIComponent("Re: your message on my portfolio")}"
       style="display:inline-block;background:#8b8cf0;color:#141a2e;font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;padding:14px 24px;border-radius:999px;">
      Reply to ${esc(name.split(" ")[0])} →
    </a>
  </td></tr>
  <tr><td style="padding:16px 32px;background:#1b2238;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:1px;color:#8b93a7;">
    ${esc(when)} IST · sent from <a href="https://subeshan.vercel.app" style="color:#8b8cf0;text-decoration:none;">subeshan.vercel.app</a>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

type Body = { name?: unknown; email?: unknown; message?: unknown; company?: unknown; elapsed?: unknown };

// ── Spam protection (invisible to people) ──────────────────────────────────────────
// 1. Honeypot field ("company") that only bots fill in.
// 2. Time trap: people need more than a few seconds to write a message; scripts don't.
// 3. Link limit: spam is mostly links.
// 4. Rate limit per IP (best effort: kept in memory on each server instance).
const MIN_FILL_MS = 3000;
const MAX_LINKS = 4;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

/** Thank-you email for the visitor, in the same style as the notification. */
function autoReplyHtml(name: string, message: string) {
  const first = esc(name.split(" ")[0]);
  const body = esc(message).replace(/\r?\n/g, "<br>");
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5f6fa;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f6fa;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#141a2e;color:#f5f6fa;font-family:Helvetica,Arial,sans-serif;">
  <tr><td style="padding:28px 32px 0;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8b93a7;">
    Subeshan Cobalakirouchenin · Portfolio
  </td></tr>
  <tr><td style="padding:14px 32px 0;font-size:34px;line-height:1.05;font-weight:bold;text-transform:uppercase;letter-spacing:-0.5px;">
    Thanks, ${first}<span style="color:#8b8cf0;">.</span>
  </td></tr>
  <tr><td style="padding:16px 32px 0;font-size:17px;line-height:1.6;color:#f5f6fa;">
    I got your message and will reply soon. In the meantime, here's what you sent:
  </td></tr>
  <tr><td style="padding:20px 32px 0;">
    <div style="border-left:2px solid #8b8cf0;padding:4px 0 4px 16px;font-size:15px;line-height:1.6;color:#b4bacb;">${body}</div>
  </td></tr>
  <tr><td style="padding:28px 32px 32px;">
    <a href="https://subeshan.vercel.app/#work" style="display:inline-block;background:#8b8cf0;color:#141a2e;font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;padding:14px 24px;border-radius:999px;">See my work →</a>
  </td></tr>
  <tr><td style="padding:16px 32px;background:#1b2238;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:1px;color:#8b93a7;">
    Automatic reply from <a href="https://subeshan.vercel.app" style="color:#8b8cf0;text-decoration:none;">subeshan.vercel.app</a>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return Response.json({ error: "not_configured" }, { status: 503 });

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // Bots: answer "ok" so they don't retry, but send nothing
  if (typeof body.company === "string" && body.company.length > 0) return Response.json({ ok: true });
  if (typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS) return Response.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > LIMITS.name || !EMAIL_RE.test(email) || email.length > LIMITS.email || !message || message.length > LIMITS.message) {
    return Response.json({ error: "invalid_input" }, { status: 400 });
  }
  if ((message.match(/https?:\/\/|www\./gi) ?? []).length > MAX_LINKS) {
    return Response.json({ error: "too_many_links" }, { status: 400 });
  }

  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  const send = (payload: Record<string, unknown>) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, ...payload }),
    });

  const res = await send({
    to: [to],
    reply_to: email,
    subject: `New message from ${name} · subeshan.vercel.app`,
    html: emailHtml(name, email, message),
    text: `${message}\n\n— ${name} <${email}>`,
  });
  if (!res.ok) return Response.json({ error: "send_failed" }, { status: 502 });

  // Auto-reply to the visitor, after the response so the form doesn't wait for it.
  // Resend only delivers to other people's inboxes from a verified domain, so this runs
  // only when CONTACT_FROM_EMAIL (an address on that domain) is set.
  if (process.env.CONTACT_FROM_EMAIL) {
    after(async () => {
      await send({
        to: [email],
        reply_to: to,
        subject: "Thanks for your message · Subeshan",
        html: autoReplyHtml(name, message),
        text: `Hi ${name.split(" ")[0]},\n\nThanks for your message. I got it and will reply soon.\n\nYou wrote:\n${message}\n\n— Subeshan\nhttps://subeshan.vercel.app`,
      }).catch(() => {});
    });
  }

  return Response.json({ ok: true });
}

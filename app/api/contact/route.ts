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
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#ece8df;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ece8df;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0e0e0e;color:#ece8df;font-family:Helvetica,Arial,sans-serif;">
  <tr><td style="padding:28px 32px 0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8d887e;">
    Portfolio · New message
  </td></tr>
  <tr><td style="padding:14px 32px 0;font-size:34px;line-height:1.05;font-weight:bold;text-transform:uppercase;letter-spacing:-0.5px;">
    ${esc(name)}<span style="color:#ff4f1f;">.</span>
  </td></tr>
  <tr><td style="padding:10px 32px 0;">
    <a href="mailto:${esc(email)}" style="color:#ff4f1f;font-size:15px;text-decoration:none;">${esc(email)}</a>
  </td></tr>
  <tr><td style="padding:24px 32px 0;"><div style="height:1px;background:#2a2a2a;"></div></td></tr>
  <tr><td style="padding:24px 32px;font-size:17px;line-height:1.6;color:#ece8df;">${body}</td></tr>
  <tr><td style="padding:0 32px 32px;">
    <a href="mailto:${esc(email)}?subject=${encodeURIComponent("Re: your message on my portfolio")}"
       style="display:inline-block;background:#ff4f1f;color:#0e0e0e;font-family:'Courier New',monospace;font-size:12px;letter-spacing:2px;text-transform:uppercase;text-decoration:none;padding:14px 24px;border-radius:999px;">
      Reply to ${esc(name.split(" ")[0])} →
    </a>
  </td></tr>
  <tr><td style="padding:16px 32px;background:#161616;font-family:'Courier New',monospace;font-size:11px;letter-spacing:1px;color:#8d887e;">
    ${esc(when)} IST · sent from <a href="https://subeshan.vercel.app" style="color:#ff4f1f;text-decoration:none;">subeshan.vercel.app</a>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

type Body = { name?: unknown; email?: unknown; message?: unknown; company?: unknown };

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

  // Honeypot: real visitors never see or fill the "company" field
  if (typeof body.company === "string" && body.company.length > 0) return Response.json({ ok: true });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > LIMITS.name || !EMAIL_RE.test(email) || email.length > LIMITS.email || !message || message.length > LIMITS.message) {
    return Response.json({ error: "invalid_input" }, { status: 400 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New message from ${name} · subeshan.vercel.app`,
      html: emailHtml(name, email, message),
      text: `${message}\n\n— ${name} <${email}>`,
    }),
  });

  if (!res.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}

import { enquiryToText, validateEnquiry } from "@/lib/enquiry";

// Secrets are set on the Worker (Cloudflare dashboard → Settings → Variables
// and Secrets). Workers expose them on process.env with nodejs_compat.
//   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret
//   RESEND_API_KEY        Resend API key (sends the enquiry email)
//   CONTACT_TO_EMAIL      where enquiries are delivered
//   RESEND_FROM           optional, e.g. "Jogie.K Studio <hello@yourdomain.com>"

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // Only accept posts from this site.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: "Forbidden" }, 403);
  }

  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO_EMAIL, RESEND_FROM } = process.env;
  if (!TURNSTILE_SECRET_KEY || !RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error("enquiry: missing TURNSTILE_SECRET_KEY, RESEND_API_KEY or CONTACT_TO_EMAIL");
    return json({ error: "not_configured" }, 503);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (typeof body.website === "string" && body.website) return json({ ok: true });

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length) return json({ error: "validation", errors }, 400);

  const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get("cf-connecting-ip") ?? "",
    }),
  });
  const outcome = (await verify.json().catch(() => ({}))) as { success?: boolean };
  if (!outcome.success) return json({ error: "turnstile" }, 403);

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: RESEND_FROM || "Jogie.K Studio <onboarding@resend.dev>",
      to: [CONTACT_TO_EMAIL],
      reply_to: data.email,
      subject: `New enquiry: ${data.projectType} — ${data.name}`,
      text: enquiryToText(data),
    }),
  });
  if (!sent.ok) {
    console.error("enquiry: Resend failed", sent.status, await sent.text());
    return json({ error: "send_failed" }, 502);
  }
  return json({ ok: true });
}

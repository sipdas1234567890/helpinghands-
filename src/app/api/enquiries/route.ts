import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/auth";
import { addEnquiry, getSiteConfig } from "@/lib/cms-store";
import { ENQUIRY_TYPE_OPTIONS, enquirySubmissionSchema } from "@/lib/validation";
import { buildWhatsappUrl } from "@/lib/whatsapp";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "local";
}

async function sendOptionalTransactionalAlert(params: {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  enquiryTypeLabel: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.NOTIFICATION_FROM_EMAIL?.trim();
  const toEmail = process.env.NOTIFICATION_TO_EMAIL?.trim();
  if (!apiKey || !fromEmail || !toEmail) {
    return { sent: false, reason: "transactional_email_not_configured" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: params.email,
        subject: `[Helping Hands Enquiry] ${params.enquiryTypeLabel} — ${params.name}`,
        text: [
          `New website enquiry received`,
          `Category: ${params.enquiryTypeLabel}`,
          `Name: ${params.name}`,
          `Email: ${params.email}`,
          `Phone: ${params.phone}`,
          `Organisation: ${params.organisation || "Not specified"}`,
          ``,
          `Message:`,
          params.message,
        ].join("\n"),
      }),
    });
    return { sent: response.ok, reason: response.ok ? "sent" : `http_${response.status}` };
  } catch {
    return { sent: false, reason: "network_error" };
  }
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`enquiry:${ip}`, 6, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many enquiry attempts. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = enquirySubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Please check the highlighted form fields.", fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot spam filter: silently accept without saving to avoid tipping off bots
  if (data.websiteHoneypot && data.websiteHoneypot.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      enquiryId: "received",
      message: "Thank you. Your enquiry has been received.",
    });
  }

  // Optional Cloudflare Turnstile verification if configured in env
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret && typeof body === "object" && body !== null && "turnstileToken" in body) {
    const token = String((body as { turnstileToken?: unknown }).turnstileToken ?? "");
    if (!token) {
      return NextResponse.json({ error: "Bot verification token is missing." }, { status: 400 });
    }
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: token,
        remoteip: ip,
      }),
    });
    const verifyJson = (await verifyRes.json()) as { success?: boolean };
    if (!verifyJson.success) {
      return NextResponse.json({ error: "Bot verification failed. Please try again." }, { status: 400 });
    }
  }

  const saved = await addEnquiry({
    name: data.name,
    email: data.email,
    phone: data.phone,
    organisation: data.organisation || undefined,
    enquiryType: data.enquiryType,
    message: data.message,
    sourcePage: data.sourcePage,
  });

  const typeLabel =
    ENQUIRY_TYPE_OPTIONS.find((item) => item.value === data.enquiryType)?.label ?? data.enquiryType;

  const emailResult = await sendOptionalTransactionalAlert({
    name: data.name,
    email: data.email,
    phone: data.phone,
    organisation: data.organisation,
    enquiryTypeLabel: typeLabel,
    message: data.message,
  });

  const config = await getSiteConfig();
  const whatsappUrl = buildWhatsappUrl(config.whatsappNumber, data.enquiryType, data.organisation);

  return NextResponse.json(
    {
      ok: true,
      enquiryId: saved.id,
      enquiryTypeLabel: typeLabel,
      emailAlertSent: emailResult.sent,
      whatsappUrl,
      message:
        "Thank you for contacting Helping Hands. Your enquiry has been recorded and routed to the relevant team.",
    },
    { status: 201 }
  );
}

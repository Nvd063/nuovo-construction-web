import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";

import { contactConfig } from "@/config/contact";
import { inquirySchema } from "@/lib/inquiry-schema";

export const runtime = "nodejs";

// Best-effort per-instance protection. Use a shared store/edge rate limits in a scaled deployment.
const windows = new Map<string, { count: number; expires: number }>();
const HOUR = 60 * 60 * 1000;

function take(key: string, limit: number, now: number) {
  const item = windows.get(key);
  if (item && item.expires > now) {
    if (item.count >= limit) return false;
    item.count++;
    return true;
  }
  windows.set(key, { count: 1, expires: now + HOUR });
  return true;
}

function error(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return error("Invalid request format.", 415);
  }

  try {
    // This is a small text-only inquiry; no attachments or uploads.
    const input = await request.text();
    if (input.length > 12000) return error("The inquiry is too large.", 413);

    let payload: unknown;
    try { payload = JSON.parse(input); }
    catch { return error("Invalid inquiry.", 400); }

    const result = inquirySchema.safeParse(payload);
    if (!result.success) return error(result.error.issues[0]?.message ?? "Please check your inquiry details.", 400);
    const data = result.data;
    if (data.website) return error("Unable to process this inquiry.", 400);

    const smtpUser = process.env.SMTP_USER?.trim() || contactConfig.email;
    const smtpPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");
    if (!smtpPassword) return error("Email inquiry is temporarily unavailable. Please contact us via WhatsApp.", 503);

    const now = Date.now();
    for (const [key, value] of windows) {
      if (value.expires <= now) windows.delete(key);
    }
    const senderIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 80) || "unknown";
    if (!take("global", 30, now) || !take(`ip:${senderIp}`, 5, now) || !take(`email:${data.email.toLowerCase()}`, 2, now)) {
      return error("Too many inquiries. Please try later or contact us on WhatsApp.", 429);
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPassword },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    const reference = randomUUID().slice(0, 8).toUpperCase();
    const ownerText = [
      "New NUOVO project inquiry",
      `Reference: ${reference}`,
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Service: ${data.service}`,
      `Location: ${data.location || "Not provided"}`,
      `Design reference: ${data.project || "None"}`,
      "",
      "Project brief:",
      data.message,
    ].join("\n");

    // Main email must be accepted before reporting a successful inquiry.
    const receipt = await transporter.sendMail({
      from: { name: "NUOVO Website", address: smtpUser },
      to: contactConfig.email,
      replyTo: data.email,
      subject: `New project inquiry — ${reference}`,
      text: ownerText,
    });
    if (!receipt.accepted.length) return error("Email inquiry could not be accepted. Please try WhatsApp.", 502);

    let acknowledgementAccepted = false;
    try {
      // Do not relay arbitrary input in the acknowledgement.
      const acknowledgement = await transporter.sendMail({
        from: { name: "NUOVO Construction Services", address: smtpUser },
        to: data.email,
        replyTo: contactConfig.email,
        subject: `We received your NUOVO inquiry — ${reference}`,
        text: [
          "Thank you for contacting NUOVO Construction Services.",
          "",
          `Your inquiry reference is ${reference}.`,
          `Selected service: ${data.service}`,
          "We will review your project requirements and get in touch.",
          "",
          "For follow-up:",
          contactConfig.email,
          contactConfig.phoneDisplay,
          "",
          "Regards,",
          "NUOVO Construction Services",
        ].join("\n"),
      });
      acknowledgementAccepted = acknowledgement.accepted.length > 0;
    } catch {
      // The owner notification was accepted; never encourage a duplicate retry.
      console.warn("NUOVO inquiry acknowledgement could not be accepted.");
    }

    return NextResponse.json({ ok: true, reference, acknowledgementAccepted }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    // Do not expose credentials, SMTP internals or visitor data in logs/responses.
    console.error("NUOVO inquiry email failed.");
    return error("Email inquiry could not be completed. Please try again later or use WhatsApp.", 502);
  }
}

import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import { consultationSchema, ConsultationFormData } from "@/src/lib/consultationSchema";
import { siteConfig } from "@/src/data/siteConfig";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  return `RCM-${year}-${randomInt(100, 1000)}`;
}

function buildAdvocateEmailHtml(data: ConsultationFormData, refId: string): string {
  const safeRef = escapeHtml(refId);
  const safeName = escapeHtml(data.fullName);
  const safePhone = escapeHtml(data.phone);
  const safeEmail = escapeHtml(data.email);
  const safeMatter = escapeHtml(data.matterType);
  const safeMode = escapeHtml(data.consultationMode);
  const safeSlot = escapeHtml(data.timeSlot);
  const safeDate = escapeHtml(data.preferredDate || "Not specified");
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br/>");
  const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>New Consultation Request — ${safeRef}</title>
</head>
<body style="margin:0;padding:24px;background-color:#F3F4F6;font-family:Arial,Helvetica,sans-serif;color:#111111;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-top:4px solid #B08D57;border-radius:6px;overflow:hidden;">
    <tr>
      <td style="background:#0A0A0A;padding:24px 28px;color:#FFFFFF;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B08D57;font-weight:bold;">
          ${escapeHtml(siteConfig.firmName)} &bull; ${escapeHtml(siteConfig.firmSubtitle)}
        </p>
        <h1 style="margin:0;font-size:22px;font-family:Georgia,serif;color:#FFFFFF;">
          New Consultation &amp; Case Inquiry
        </h1>
        <p style="margin:8px 0 0;font-size:13px;color:#D4D4D4;">
          Reference ID: <strong style="color:#C5A880;font-family:monospace;">${safeRef}</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;width:38%;font-weight:bold;">Full Legal Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Mobile Number</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;"><a href="tel:${safePhone}" style="color:#111111;text-decoration:underline;">${safePhone}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Email Address</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;"><a href="mailto:${safeEmail}" style="color:#111111;text-decoration:underline;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Category of Matter</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;font-weight:bold;">${safeMatter}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Consultation Mode</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeMode}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Preferred Time Slot</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeSlot}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Preferred Date</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeDate}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Submitted (IST)</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#4B5563;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>

        <div style="margin-top:20px;padding:16px;background:#F9FAFB;border-left:3px solid #B08D57;border-radius:4px;">
          <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#6B7280;font-weight:bold;">
            Summary of Case / Legal Matter
          </p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#111111;">${safeMessage}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="background:#F9FAFB;padding:16px 28px;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;">
        Sent from the online consultation portal of ${escapeHtml(siteConfig.name)} (${escapeHtml(siteConfig.firmName)}). Hit Reply to respond directly to ${safeName}.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildClientConfirmationHtml(data: ConsultationFormData, refId: string): string {
  const safeRef = escapeHtml(refId);
  const safeName = escapeHtml(data.fullName);
  const safeMatter = escapeHtml(data.matterType);
  const safeMode = escapeHtml(data.consultationMode);
  const safeSlot = escapeHtml(data.timeSlot);
  const safeDate = escapeHtml(data.preferredDate || "To be confirmed by chambers");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Consultation Request Registered — ${safeRef}</title>
</head>
<body style="margin:0;padding:24px;background-color:#F3F4F6;font-family:Arial,Helvetica,sans-serif;color:#111111;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-top:4px solid #B08D57;border-radius:6px;overflow:hidden;">
    <tr>
      <td style="background:#0A0A0A;padding:22px 26px;color:#FFFFFF;">
        <p style="margin:0 0 4px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B08D57;font-weight:bold;">
          ${escapeHtml(siteConfig.firmName)}
        </p>
        <h1 style="margin:0;font-size:20px;font-family:Georgia,serif;color:#FFFFFF;">
          Consultation Request Acknowledgement
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 26px;font-size:14px;line-height:1.6;color:#374151;">
        <p style="margin-top:0;">Dear <strong>${safeName}</strong>,</p>
        <p>
          Thank you for contacting <strong>${escapeHtml(siteConfig.name)}</strong> (${escapeHtml(siteConfig.firmName)}). Your consultation request has been received with the following details:
        </p>
        <div style="padding:14px 16px;background:#F9FAFB;border:1px solid #E5E7EB;border-left:3px solid #B08D57;border-radius:4px;margin:16px 0;">
          <p style="margin:0 0 6px;"><strong>Reference ID:</strong> <span style="font-family:monospace;color:#111111;">${safeRef}</span></p>
          <p style="margin:0 0 6px;"><strong>Matter Category:</strong> ${safeMatter}</p>
          <p style="margin:0 0 6px;"><strong>Mode:</strong> ${safeMode}</p>
          <p style="margin:0 0 6px;"><strong>Preferred Date:</strong> ${safeDate}</p>
          <p style="margin:0;"><strong>Time Slot:</strong> ${safeSlot}</p>
        </div>
        <p>
          Our chambers will contact you shortly on your registered phone or email to confirm your consultation slot.
        </p>
        <p style="margin-bottom:0;font-size:12px;color:#6B7280;border-top:1px solid #E5E7EB;padding-top:14px;">
          <strong>${escapeHtml(siteConfig.firmName)}</strong><br/>
          ${escapeHtml(siteConfig.contact.address)}<br/>
          Phone: ${escapeHtml(siteConfig.contact.phone)} &bull; Email: ${escapeHtml(siteConfig.contact.email)}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function saveConsultationToFirestore(
  data: ConsultationFormData,
  refId: string,
  emailDelivered: boolean
): Promise<boolean> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();

  if (!projectId || !apiKey) return false;

  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents/consultations?documentId=${encodeURIComponent(
    refId
  )}&key=${encodeURIComponent(apiKey)}`;

  const payload = {
    fields: {
      refId: { stringValue: refId },
      fullName: { stringValue: data.fullName },
      phone: { stringValue: data.phone },
      email: { stringValue: data.email },
      matterType: { stringValue: data.matterType },
      consultationMode: { stringValue: data.consultationMode },
      timeSlot: { stringValue: data.timeSlot },
      preferredDate: { stringValue: data.preferredDate || "" },
      message: { stringValue: data.message },
      status: { stringValue: "New" },
      adminNotes: { stringValue: "" },
      emailDelivered: { booleanValue: emailDelivered },
      createdAt: { stringValue: new Date().toISOString() },
    },
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.warn("Firestore consultation write warning:", res.status, errText);
      return false;
    }

    return true;
  } catch (error) {
    console.warn("Firestore consultation REST error:", error);
    return false;
  }
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipSubmissionLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipSubmissionLog.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipSubmissionLog.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many consultation requests submitted in a short window. Please wait a few minutes or call +91 90352 11338 directly.",
        },
        { status: 429 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON request payload." },
        { status: 400 }
      );
    }

    const parsed = consultationSchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid consultation form submission.";
      return NextResponse.json(
        { success: false, error: firstIssue },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent honeypot discard for spam bots
    if (data.website_honeypot && data.website_honeypot.trim().length > 0) {
      return NextResponse.json({
        success: true,
        refId: generateReferenceId(),
      });
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const hasFirebase = Boolean(
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() &&
        process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim()
    );

    if (!apiKey && !hasFirebase) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Consultation service is currently unavailable. Please call +91 90352 11338 or WhatsApp RCM LAW CHAMBERS directly.",
        },
        { status: 503 }
      );
    }

    const refId = generateReferenceId();
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "RCM LAW CHAMBERS <onboarding@resend.dev>";
    const toEmail =
      process.env.RESEND_TO_EMAIL?.trim() || siteConfig.contact.email;

    let emailDelivered = false;
    let emailId: string | null = null;

    if (apiKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `Consultation Request [${refId}] — ${data.matterType} | ${data.fullName}`,
          html: buildAdvocateEmailHtml(data, refId),
        }),
      });

      const resendData = (await resendResponse.json().catch(() => ({}))) as {
        id?: string;
        message?: string;
      };

      if (!resendResponse.ok) {
        console.error("Resend API error:", resendResponse.status, resendData);
        // Save to Firestore anyway so no lead is lost, then report if neither succeeded
        const savedFallback = await saveConsultationToFirestore(data, refId, false);
        if (!savedFallback) {
          return NextResponse.json(
            {
              success: false,
              error:
                resendData.message ||
                "Unable to deliver consultation request right now. Please call +91 90352 11338 or WhatsApp our chambers.",
            },
            { status: 502 }
          );
        }
      } else {
        emailDelivered = true;
        emailId = resendData.id ?? null;

        const sendClientConfirmation =
          process.env.RESEND_SEND_CLIENT_CONFIRMATION?.toLowerCase() === "true" &&
          !fromEmail.includes("onboarding@resend.dev");

        if (sendClientConfirmation) {
          try {
            await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: fromEmail,
                to: [data.email],
                reply_to: toEmail,
                subject: `Consultation Request Received [${refId}] — ${siteConfig.firmName}`,
                html: buildClientConfirmationHtml(data, refId),
              }),
            });
          } catch (clientEmailError) {
            console.warn("Non-fatal client confirmation email error:", clientEmailError);
          }
        }
      }
    }

    const savedToFirestore = await saveConsultationToFirestore(data, refId, emailDelivered);

    return NextResponse.json({
      success: true,
      refId,
      emailId,
      emailDelivered,
      savedToFirestore,
    });
  } catch (error) {
    console.error("Consultation API route error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}

import { randomInt } from "crypto";
import { readFileSync } from "fs";
import { join } from "path";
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
  return `RCM-${year}-${randomInt(10000, 100000)}`;
}

function getSiteOrigin(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.rcmlawchambers.com";
}

let cachedCrestBase64: string | null = null;
function getCrestLogoBase64(): string | null {
  if (cachedCrestBase64) return cachedCrestBase64;
  try {
    const filePath = join(process.cwd(), "public", "rcm-crest.png");
    cachedCrestBase64 = readFileSync(filePath).toString("base64");
    return cachedCrestBase64;
  } catch {
    return null;
  }
}

function buildAdvocateEmailHtml(
  data: ConsultationFormData,
  refId: string,
  useCidLogo: boolean
): string {
  const siteOrigin = getSiteOrigin();
  const logoUrl = useCidLogo ? "cid:rcm-crest" : `${siteOrigin}/rcm-crest.png`;
  const safeRef = escapeHtml(refId);
  const safeName = escapeHtml(data.fullName);
  const safePhone = escapeHtml(data.phone);
  const safePhoneDigits = escapeHtml(data.phone.replace(/[^0-9]/g, ""));
  const safeEmail = escapeHtml(data.email);
  const safeMatter = escapeHtml(data.matterType);
  const safeMode = escapeHtml(data.consultationMode);
  const safeSlot = escapeHtml(data.timeSlot);
  const safeDate = escapeHtml(data.preferredDate || "Not specified");
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br/>");
  const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const whatsappUrl = `https://wa.me/${safePhoneDigits}?text=${encodeURIComponent(
    `Hello ${data.fullName}, this is ${siteConfig.name} (${siteConfig.firmName}) regarding your Consultation Request (${refId}).`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Consultation Request — ${safeRef}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .email-container { width: 100% !important; }
      .email-pad { padding: 20px 18px !important; }
      .detail-label { display: block !important; width: 100% !important; padding-bottom: 2px !important; border-bottom: none !important; }
      .detail-value { display: block !important; width: 100% !important; padding-top: 0 !important; padding-bottom: 12px !important; }
      .cta-btn { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; margin-bottom: 10px !important; margin-right: 0 !important; }
    }
  </style>
</head>
<body style="margin:0;padding:16px;background-color:#F3F4F6;font-family:Arial,Helvetica,sans-serif;color:#111111;-webkit-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">
        <table role="presentation" class="email-container" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-top:5px solid #B08D57;border-radius:8px;overflow:hidden;">
          <!-- Header with Crest Logo -->
          <tr>
            <td class="email-pad" style="background:#0A0A0A;padding:24px 28px;color:#FFFFFF;border-bottom:1px solid #262626;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="64" valign="middle" style="padding-right:16px;">
                    <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(siteConfig.firmName)}" width="54" height="54" style="display:block;width:54px;height:54px;border-radius:50%;border:2px solid #B08D57;background:#0A0A0A;" />
                  </td>
                  <td valign="middle">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B08D57;font-weight:bold;">
                      ${escapeHtml(siteConfig.firmName)} &bull; ${escapeHtml(siteConfig.firmSubtitle)}
                    </p>
                    <h1 style="margin:0;font-size:21px;line-height:1.25;font-family:Georgia,serif;color:#FFFFFF;">
                      New Client Consultation Request
                    </h1>
                    <p style="margin:6px 0 0;font-size:12px;color:#D4D4D4;">
                      Docket Reference: <strong style="color:#C5A880;font-family:monospace;font-size:13px;">${safeRef}</strong>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="email-pad" style="padding:26px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;width:36%;font-weight:bold;">Full Legal Name</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;font-weight:bold;">${safeName}</td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Mobile Number</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;"><a href="tel:${safePhone}" style="color:#111111;text-decoration:underline;font-weight:bold;">${safePhone}</a></td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Email Address</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;"><a href="mailto:${safeEmail}" style="color:#111111;text-decoration:underline;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Category of Matter</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#B08D57;font-weight:bold;">${safeMatter}</td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Consultation Mode</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeMode}</td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Preferred Time Slot</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeSlot}</td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Preferred Date</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#111111;">${safeDate}</td>
                </tr>
                <tr>
                  <td class="detail-label" style="padding:10px 8px 10px 0;border-bottom:1px solid #E5E7EB;color:#6B7280;font-weight:bold;">Submitted (IST)</td>
                  <td class="detail-value" style="padding:10px 0;border-bottom:1px solid #E5E7EB;color:#4B5563;">${escapeHtml(submittedAt)}</td>
                </tr>
              </table>

              <div style="margin-top:22px;padding:16px 18px;background:#F9FAFB;border:1px solid #E5E7EB;border-left:4px solid #B08D57;border-radius:6px;">
                <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:1.2px;color:#6B7280;font-weight:bold;">
                  Summary of Case / Legal Matter
                </p>
                <p style="margin:0;font-size:14px;line-height:1.65;color:#111111;">${safeMessage}</p>
              </div>

              <!-- Quick Action Buttons -->
              <div style="margin-top:24px;">
                <a href="tel:${safePhone}" class="cta-btn" style="display:inline-block;padding:11px 18px;background:#0A0A0A;color:#FFFFFF;border:1px solid #B08D57;border-radius:999px;font-size:12px;font-weight:bold;text-decoration:none;letter-spacing:0.6px;text-transform:uppercase;margin-right:8px;">
                  Call Client
                </a>
                <a href="${escapeHtml(whatsappUrl)}" class="cta-btn" style="display:inline-block;padding:11px 18px;background:#FFFFFF;color:#111111;border:1px solid #111111;border-radius:999px;font-size:12px;font-weight:bold;text-decoration:none;letter-spacing:0.6px;text-transform:uppercase;margin-right:8px;">
                  WhatsApp Client
                </a>
                <a href="${escapeHtml(siteOrigin)}/admin" class="cta-btn" style="display:inline-block;padding:11px 18px;background:#F9FAFB;color:#111111;border:1px solid #D1D5DB;border-radius:999px;font-size:12px;font-weight:bold;text-decoration:none;letter-spacing:0.6px;text-transform:uppercase;">
                  Open Admin Console
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="email-pad" style="background:#F9FAFB;padding:16px 28px;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;line-height:1.5;">
              Dispatched from <strong>${escapeHtml(siteOrigin)}</strong> for <strong>${escapeHtml(siteConfig.name)}</strong> (${escapeHtml(siteConfig.firmName)}). Hit Reply to respond directly to ${safeName}.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildClientConfirmationHtml(
  data: ConsultationFormData,
  refId: string,
  useCidLogo: boolean
): string {
  const siteOrigin = getSiteOrigin();
  const logoUrl = useCidLogo ? "cid:rcm-crest" : `${siteOrigin}/rcm-crest.png`;
  const safeRef = escapeHtml(refId);
  const safeName = escapeHtml(data.fullName);
  const safeMatter = escapeHtml(data.matterType);
  const safeMode = escapeHtml(data.consultationMode);
  const safeSlot = escapeHtml(data.timeSlot);
  const safeDate = escapeHtml(data.preferredDate || "To be confirmed by chambers");
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
    `Hello ${siteConfig.name} (${siteConfig.firmName}), I just submitted Consultation Request ${refId}.`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Consultation Request Acknowledgement — ${safeRef}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .email-container { width: 100% !important; }
      .email-pad { padding: 20px 18px !important; }
      .cta-btn { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; margin-bottom: 10px !important; margin-right: 0 !important; }
    }
  </style>
</head>
<body style="margin:0;padding:16px;background-color:#F3F4F6;font-family:Arial,Helvetica,sans-serif;color:#111111;-webkit-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">
        <table role="presentation" class="email-container" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;margin:0 auto;background:#FFFFFF;border:1px solid #E5E7EB;border-top:5px solid #B08D57;border-radius:8px;overflow:hidden;">
          <!-- Header with Crest Logo -->
          <tr>
            <td class="email-pad" style="background:#0A0A0A;padding:24px 26px;color:#FFFFFF;border-bottom:1px solid #262626;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="60" valign="middle" style="padding-right:14px;">
                    <img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(siteConfig.firmName)}" width="52" height="52" style="display:block;width:52px;height:52px;border-radius:50%;border:2px solid #B08D57;background:#0A0A0A;" />
                  </td>
                  <td valign="middle">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B08D57;font-weight:bold;">
                      ${escapeHtml(siteConfig.firmName)} &bull; ${escapeHtml(siteConfig.firmSubtitle)}
                    </p>
                    <h1 style="margin:0;font-size:20px;line-height:1.25;font-family:Georgia,serif;color:#FFFFFF;">
                      Consultation Request Registered
                    </h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="email-pad" style="padding:26px;font-size:14px;line-height:1.65;color:#374151;">
              <p style="margin-top:0;">Dear <strong>${safeName}</strong>,</p>
              <p>
                Thank you for contacting <strong>${escapeHtml(siteConfig.name)}</strong> (${escapeHtml(siteConfig.qualification)}, Advocate High Court) at <strong>${escapeHtml(siteConfig.firmName)}</strong>. Your confidential consultation request has been registered with the details below:
              </p>

              <div style="padding:16px 18px;background:#F9FAFB;border:1px solid #E5E7EB;border-left:4px solid #B08D57;border-radius:6px;margin:18px 0;">
                <p style="margin:0 0 8px;font-size:13px;"><strong>Reference ID:</strong> <span style="font-family:monospace;color:#0A0A0A;font-weight:bold;font-size:14px;">${safeRef}</span></p>
                <p style="margin:0 0 8px;font-size:13px;"><strong>Matter Category:</strong> ${safeMatter}</p>
                <p style="margin:0 0 8px;font-size:13px;"><strong>Consultation Mode:</strong> ${safeMode}</p>
                <p style="margin:0 0 8px;font-size:13px;"><strong>Preferred Date:</strong> ${safeDate}</p>
                <p style="margin:0;font-size:13px;"><strong>Preferred Time Window:</strong> ${safeSlot}</p>
              </div>

              <p>
                Our chambers will review your submission and reach out on your registered phone or email to confirm your consultation slot. Please retain your Reference ID (<strong>${safeRef}</strong>) for future correspondence.
              </p>

              <!-- Responsive Action Buttons -->
              <div style="margin:22px 0;">
                <a href="${escapeHtml(siteOrigin)}/track-enquiry" class="cta-btn" style="display:inline-block;padding:11px 18px;background:#0A0A0A;color:#FFFFFF;border:1px solid #B08D57;border-radius:999px;font-size:12px;font-weight:bold;text-decoration:none;letter-spacing:0.6px;text-transform:uppercase;margin-right:8px;">
                  Case Tracking Portal
                </a>
                <a href="${escapeHtml(whatsappUrl)}" class="cta-btn" style="display:inline-block;padding:11px 18px;background:#FFFFFF;color:#111111;border:1px solid #111111;border-radius:999px;font-size:12px;font-weight:bold;text-decoration:none;letter-spacing:0.6px;text-transform:uppercase;">
                  WhatsApp Chambers
                </a>
              </div>

              <div style="margin-top:22px;padding-top:16px;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;line-height:1.6;">
                <strong style="color:#111111;">${escapeHtml(siteConfig.firmName)}</strong> &bull; ${escapeHtml(siteConfig.name)}<br/>
                ${escapeHtml(siteConfig.contact.address)}<br/>
                Phone: <a href="tel:${escapeHtml(siteConfig.contact.phoneRaw)}" style="color:#111111;text-decoration:none;font-weight:bold;">${escapeHtml(siteConfig.contact.phone)}</a> &bull; Email: <a href="mailto:${escapeHtml(siteConfig.contact.email)}" style="color:#111111;text-decoration:none;">${escapeHtml(siteConfig.contact.email)}</a><br/>
                Hours: ${escapeHtml(siteConfig.contact.hours)}
              </div>

              <p style="margin:14px 0 0;font-size:11px;color:#9CA3AF;line-height:1.5;">
                Note: Submitting a consultation request does not automatically create an advocate-client relationship until formal engagement / Vakalatnama execution.
              </p>
            </td>
          </tr>
        </table>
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
    const rawFrom = process.env.RESEND_FROM_EMAIL?.trim() || "";
    const fromEmail =
      rawFrom.replace(/^RESEND_FROM_EMAIL=/i, "").replace(/^["']|["']$/g, "").trim() ||
      "RCM LAW CHAMBERS <onboarding@resend.dev>";
    const toEmail =
      process.env.RESEND_TO_EMAIL?.trim() || siteConfig.contact.email;

    let emailDelivered = false;
    let clientEmailDelivered = false;
    let clientEmailNote: string | null = null;
    let emailId: string | null = null;

    if (apiKey) {
      const crestBase64 = getCrestLogoBase64();
      const useCidLogo = Boolean(crestBase64);
      const logoAttachments = crestBase64
        ? [
            {
              filename: "rcm-crest.png",
              content: crestBase64,
              content_id: "rcm-crest",
            },
          ]
        : undefined;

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
          html: buildAdvocateEmailHtml(data, refId, useCidLogo),
          ...(logoAttachments ? { attachments: logoAttachments } : {}),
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
      }

      // Send confirmation email to the client whenever RESEND_SEND_CLIENT_CONFIRMATION !== "false"
      const shouldSendClientEmail =
        process.env.RESEND_SEND_CLIENT_CONFIRMATION?.toLowerCase() !== "false";

      if (shouldSendClientEmail) {
        try {
          const clientRes = await fetch("https://api.resend.com/emails", {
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
              html: buildClientConfirmationHtml(data, refId, useCidLogo),
              ...(logoAttachments ? { attachments: logoAttachments } : {}),
            }),
          });
          if (clientRes.ok) {
            clientEmailDelivered = true;
          } else {
            const errJson = (await clientRes.json().catch(() => ({}))) as {
              message?: string;
            };
            clientEmailNote = errJson.message || `Resend status ${clientRes.status}`;
            console.warn("Client confirmation email notice:", clientRes.status, errJson);
          }
        } catch (clientEmailError) {
          clientEmailNote =
            clientEmailError instanceof Error
              ? clientEmailError.message
              : "Client confirmation email failed";
          console.warn("Non-fatal client confirmation email error:", clientEmailError);
        }
      }
    }

    const savedToFirestore = await saveConsultationToFirestore(data, refId, emailDelivered);

    return NextResponse.json({
      success: true,
      refId,
      emailId,
      emailDelivered,
      clientEmailDelivered,
      clientEmailNote,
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

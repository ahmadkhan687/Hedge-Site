import { Resend } from "resend";
import { createConfirmSubscribeToken } from "@/lib/confirm-subscribe-token";
import { isValidEmail, normalizeEmail } from "@/lib/subscribers";

function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendSubscribeConfirmEmail(
  rawEmail: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.EMAIL_FROM || "The Hedge Collective <onboarding@resend.dev>";

  if (!apiKey) {
    return { ok: false, error: "Email is not configured." };
  }

  const email = normalizeEmail(rawEmail);
  if (!isValidEmail(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }

  const siteUrl = getSiteUrl();
  const token = createConfirmSubscribeToken(email);
  const confirmUrl = `${siteUrl}/api/confirm-subscribe?token=${encodeURIComponent(token)}`;
  const logoUrl = `${siteUrl}/Home/logo.png`;
  const buttonStyle =
    "display:inline-block;background:#111111;color:#ffffff;text-decoration:none;padding:14px 22px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;border:1px solid #111111;";

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: email,
    subject: "Confirm your Hedge Collective briefing subscription",
    html: `
      <div style="margin:0;padding:0;background:#F4F0EA;">
        <div style="font-family:Georgia,'Times New Roman',serif;max-width:560px;margin:0 auto;padding:40px 24px;color:#111111;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;">
            <tr>
              <td style="vertical-align:middle;padding-right:12px;">
                <img src="${logoUrl}" alt="The Hedge Collective" width="40" height="40" style="display:block;border:0;width:40px;height:40px;" />
              </td>
              <td style="vertical-align:middle;">
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#111111;">
                  THE HEDGE COLLECTIVE
                </p>
              </td>
            </tr>
          </table>

          <h1 style="font-size:28px;font-weight:500;line-height:1.25;margin:0 0 16px;color:#111111;">
            Confirm your subscription
          </h1>
          <p style="font-size:16px;line-height:1.6;margin:0 0 12px;">
            Hi,
          </p>
          <p style="font-size:16px;line-height:1.6;margin:0 0 24px;">
            Please confirm <strong>${escapeHtml(email)}</strong> to receive briefing emails from The Hedge Collective.
            This link expires in 48 hours.
          </p>
          <p style="margin:0 0 28px;">
            <a href="${confirmUrl}" style="${buttonStyle}">Confirm subscription</a>
          </p>
          <p style="font-size:13px;line-height:1.5;margin:0;color:#6B665F;font-family:Arial,Helvetica,sans-serif;">
            If you did not request this, you can ignore this email.
          </p>
        </div>
      </div>
    `,
  });

  if (error) {
    return { ok: false, error: "Unable to send confirmation email right now." };
  }

  return { ok: true };
}

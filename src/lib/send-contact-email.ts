import { Resend } from "resend";

export type ContactFormPayload = {
  name: string;
  institution: string;
  role: string;
  contact: string;
  problem: string;
};

const CONTACT_TO =
  process.env.CONTACT_FORM_TO?.trim() ||
  "innovate@thehedgecollective.com";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function row(label: string, value: string): string {
  const safe = escapeHtml(value) || "—";
  return `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #e8e4dc;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#555;vertical-align:top;width:160px;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 12px;border-bottom:1px solid #e8e4dc;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.5;color:#0C0C0C;white-space:pre-wrap;">
        ${safe}
      </td>
    </tr>
  `;
}

/**
 * Send a request-access / briefing enquiry to the innovate inbox via Resend.
 */
export async function sendContactEmail(
  payload: ContactFormPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.EMAIL_FROM || "The Hedge Collective <onboarding@resend.dev>";

  if (!apiKey) {
    return { ok: false, error: "Email is not configured." };
  }

  const name = payload.name.trim();
  const contact = payload.contact.trim();
  if (!name || !contact) {
    return {
      ok: false,
      error: "Please fill in at least your name and a way to reach you.",
    };
  }

  const institution = payload.institution.trim();
  const role = payload.role.trim();
  const problem = payload.problem.trim();

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: CONTACT_TO,
    subject: "New Website Contact Form Submission",
    replyTo: contact.includes("@") ? contact : undefined,
    html: `
      <div style="margin:0;padding:0;background:#F7F5EF;">
        <div style="font-family:Georgia,'Times New Roman',serif;max-width:640px;margin:0 auto;padding:40px 24px;color:#0C0C0C;">
          <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
            THE HEDGE COLLECTIVE
          </p>
          <h1 style="font-size:24px;font-weight:500;line-height:1.25;margin:0 0 20px;">
            New briefing request
          </h1>
          <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e8e4dc;">
            ${row("Name", name)}
            ${row("Organisation", institution)}
            ${row("Role", role)}
            ${row("Contact", contact)}
            ${row("About", problem)}
          </table>
        </div>
      </div>
    `,
  });

  if (error) {
    return { ok: false, error: "Unable to send your request right now." };
  }

  return { ok: true };
}

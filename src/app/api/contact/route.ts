import { NextResponse } from "next/server";
import { verifyRecaptchaToken } from "@/lib/recaptcha";
import { sendContactEmail } from "@/lib/send-contact-email";

type ContactBody = {
  name?: string;
  institution?: string;
  role?: string;
  contact?: string;
  problem?: string;
  captchaToken?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;

    const captcha = await verifyRecaptchaToken(body.captchaToken ?? "");
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }

    const result = await sendContactEmail({
      name: body.name ?? "",
      institution: body.institution ?? "",
      role: body.role ?? "",
      contact: body.contact ?? "",
      problem: body.problem ?? "",
    });

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      message: "Request sent successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send your request right now." },
      { status: 500 },
    );
  }
}

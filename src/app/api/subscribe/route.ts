import { NextResponse } from "next/server";
import { requestSubscribe } from "@/lib/subscribers-api";
import { sendSubscribeConfirmEmail } from "@/lib/send-subscribe-confirm-email";
import { normalizeEmail } from "@/lib/subscribers";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = normalizeEmail(body.email ?? "");

    const result = await requestSubscribe(email);

    if (result.kind === "error") {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    if (result.kind === "already_confirmed") {
      return NextResponse.json({
        ok: true,
        already: true,
        message: "You are already subscribed to briefings.",
      });
    }

    const emailResult = await sendSubscribeConfirmEmail(email);
    if (!emailResult.ok) {
      return NextResponse.json({ error: emailResult.error }, { status: 500 });
    }

    const pendingAgain = result.kind === "already_pending";
    return NextResponse.json({
      ok: true,
      pending: true,
      resent: pendingAgain,
      message: pendingAgain
        ? "Check your email — we sent another confirmation link."
        : "Check your email to confirm your subscription.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { verifyConfirmSubscribeToken } from "@/lib/confirm-subscribe-token";
import { confirmSubscriberEmail } from "@/lib/subscribers-api";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function redirectToStatus(
  request: Request,
  status: "ok" | "already" | "invalid" | "error",
) {
  const url = new URL("/confirm-subscribe", request.url);
  url.searchParams.set("status", status);
  return NextResponse.redirect(url);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token") ?? "";

  const email = verifyConfirmSubscribeToken(token);
  if (!email) {
    return redirectToStatus(request, "invalid");
  }

  if (!isSupabaseConfigured()) {
    return redirectToStatus(request, "error");
  }

  const result = await confirmSubscriberEmail(email);
  if (result.kind === "confirmed") {
    return redirectToStatus(request, "ok");
  }
  if (result.kind === "already_confirmed") {
    return redirectToStatus(request, "already");
  }
  if (result.kind === "missing") {
    return redirectToStatus(request, "invalid");
  }

  return redirectToStatus(request, "error");
}

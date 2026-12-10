import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import {
  isValidEmail,
  normalizeEmail,
  type Subscriber,
  type SubscriberStatus,
} from "@/lib/subscribers";

function mapRow(row: Record<string, unknown>): Subscriber {
  const statusRaw = String(row.status ?? "confirmed");
  const status: SubscriberStatus =
    statusRaw === "pending" ? "pending" : "confirmed";

  return {
    id: String(row.id),
    email: String(row.email),
    created_at: String(row.created_at),
    status,
    confirmed_at: row.confirmed_at ? String(row.confirmed_at) : null,
  };
}

export type SubscribeRequestResult =
  | { kind: "created" }
  | { kind: "already_pending" }
  | { kind: "already_confirmed" }
  | { kind: "error"; error: string };

/**
 * Creates a pending subscriber (or reports existing state).
 * Confirmation email is sent by the API route after this succeeds.
 */
export async function requestSubscribe(
  rawEmail: string,
): Promise<SubscribeRequestResult> {
  if (!isSupabaseConfigured()) {
    return { kind: "error", error: "Supabase is not configured." };
  }

  const email = normalizeEmail(rawEmail);
  if (!isValidEmail(email)) {
    return { kind: "error", error: "Enter a valid email address." };
  }

  const supabase = createPublicClient();
  const { data, error } = await supabase.rpc("request_subscribe", {
    p_email: email,
  });

  if (error) {
    return { kind: "error", error: error.message };
  }

  const result = String(data ?? "");
  if (result === "created") return { kind: "created" };
  if (result === "already_pending") return { kind: "already_pending" };
  if (result === "already_confirmed") return { kind: "already_confirmed" };
  if (result === "invalid") {
    return { kind: "error", error: "Enter a valid email address." };
  }

  return { kind: "error", error: "Unable to subscribe right now." };
}

export type ConfirmSubscribeResult =
  | { kind: "confirmed" }
  | { kind: "already_confirmed" }
  | { kind: "missing" }
  | { kind: "error"; error: string };

export async function confirmSubscriberEmail(
  rawEmail: string,
): Promise<ConfirmSubscribeResult> {
  if (!isSupabaseConfigured()) {
    return { kind: "error", error: "Supabase is not configured." };
  }

  const email = normalizeEmail(rawEmail);
  const supabase = createPublicClient();
  const { data, error } = await supabase.rpc("confirm_subscriber_email", {
    p_email: email,
  });

  if (error) {
    return { kind: "error", error: error.message };
  }

  const result = String(data ?? "");
  if (result === "confirmed") return { kind: "confirmed" };
  if (result === "already_confirmed") return { kind: "already_confirmed" };
  if (result === "missing") return { kind: "missing" };

  return { kind: "error", error: "Unable to confirm subscription." };
}

/** Admin list — pending + confirmed. */
export async function getAllSubscribers(): Promise<Subscriber[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subscribers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("getAllSubscribers:", error?.message);
    return [];
  }

  return data.map((row) => mapRow(row as Record<string, unknown>));
}

/** Article notifications — confirmed only. */
export async function getConfirmedSubscribers(): Promise<Subscriber[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subscribers")
    .select("*")
    .eq("status", "confirmed")
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("getConfirmedSubscribers:", error?.message);
    return [];
  }

  return data.map((row) => mapRow(row as Record<string, unknown>));
}

export async function deleteSubscriber(
  id: string,
): Promise<{ error: string | null }> {
  const supabase = await createClient();
  const { error } = await supabase.from("subscribers").delete().eq("id", id);
  return { error: error?.message ?? null };
}

export async function getSubscriberCount(): Promise<number> {
  if (!isSupabaseConfigured()) return 0;

  const supabase = await createClient();
  const { count, error } = await supabase
    .from("subscribers")
    .select("*", { count: "exact", head: true })
    .eq("status", "confirmed");

  if (error) {
    console.error("getSubscriberCount:", error.message);
    return 0;
  }

  return count ?? 0;
}

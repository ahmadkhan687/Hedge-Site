"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Subscriber, SubscriberStatus } from "@/lib/subscribers";
import { createClient } from "@/lib/supabase/client";

type AdminSubscribersListProps = {
  subscribers: Subscriber[];
};

type Tab = SubscriberStatus;

export default function AdminSubscribersList({
  subscribers,
}: AdminSubscribersListProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("confirmed");

  const confirmedCount = useMemo(
    () => subscribers.filter((s) => s.status === "confirmed").length,
    [subscribers],
  );
  const pendingCount = useMemo(
    () => subscribers.filter((s) => s.status === "pending").length,
    [subscribers],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subscribers.filter((s) => {
      if (s.status !== tab) return false;
      if (!q) return true;
      return s.email.toLowerCase().includes(q);
    });
  }, [subscribers, query, tab]);

  async function handleDelete(id: string, email: string) {
    if (!window.confirm(`Remove “${email}” from the briefing list?`)) return;

    setBusyId(id);
    setError("");
    const supabase = createClient();
    const { error: deleteError } = await supabase
      .from("subscribers")
      .delete()
      .eq("id", id);
    setBusyId(null);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    router.refresh();
  }

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "confirmed", label: "Confirmed", count: confirmedCount },
    { id: "pending", label: "Pending", count: pendingCount },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="font-inter text-sm font-extrabold uppercase tracking-[0.08em] text-[#C6A02C]">
            Briefings
          </p>
          <h1 className="font-eb-garamond text-[clamp(2rem,4vw,40px)] font-medium text-[#111]">
            Subscribers
          </h1>
          <p className="font-inter text-sm text-[#6B665F]">
            Only confirmed subscribers get email when you publish.
          </p>
        </div>

        <label className="w-full sm:w-auto sm:min-w-[240px]">
          <span className="sr-only">Search subscribers</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search emails…"
            className="h-11 w-full border-0 border-b border-[#111]/20 bg-transparent font-inter text-base text-[#111] outline-none placeholder:text-[#111]/35 focus:border-[#111]/50"
          />
        </label>
      </div>

      <div
        role="tablist"
        aria-label="Subscriber status"
        className="flex flex-wrap gap-2 border-b border-[#111]/10 pb-0"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`-mb-px border-b-2 px-4 py-3 font-inter text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                active
                  ? "border-[#111] text-[#111]"
                  : "border-transparent text-[#6B665F] hover:text-[#111]"
              }`}
            >
              {item.label}
              <span className="ml-2 text-[#6B665F]">({item.count})</span>
            </button>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="font-inter text-sm text-[#B3261E]">
          {error}
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <p className="font-inter text-base text-[#6B665F]">
          {query.trim()
            ? "No subscribers match your search."
            : tab === "pending"
              ? "No pending confirmations. People who subscribed but have not clicked the email link will appear here."
              : "No confirmed subscribers yet. After someone confirms their email, they will appear here."}
        </p>
      ) : (
        <div className="flex flex-col" role="tabpanel">
          {filtered.map((subscriber, index) => (
            <div key={subscriber.id}>
              <div className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-[1fr_140px_auto] sm:items-center sm:gap-6">
                <p className="font-inter text-base text-[#111]">
                  {subscriber.email}
                </p>
                <p className="font-inter text-sm text-[#6B665F]">
                  {new Date(subscriber.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <button
                  type="button"
                  disabled={busyId === subscriber.id}
                  onClick={() => handleDelete(subscriber.id, subscriber.email)}
                  className="justify-self-start font-inter text-xs font-semibold uppercase tracking-[0.06em] text-[#B3261E] transition-opacity hover:opacity-70 disabled:opacity-40 sm:justify-self-end"
                >
                  {busyId === subscriber.id ? "Removing…" : "Remove"}
                </button>
              </div>
              {index < filtered.length - 1 ? (
                <div className="h-px w-full bg-[#111]/[0.08]" />
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

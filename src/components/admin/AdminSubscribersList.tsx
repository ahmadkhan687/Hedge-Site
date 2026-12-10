"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Subscriber, SubscriberStatus } from "@/lib/subscribers";
import { createClient } from "@/lib/supabase/client";

type AdminSubscribersListProps = {
  subscribers: Subscriber[];
};

type Tab = SubscriberStatus;

const PAGE_SIZE = 10;

function startOfDay(dateStr: string): number | null {
  if (!dateStr) return null;
  const d = new Date(`${dateStr}T00:00:00`);
  return Number.isNaN(d.getTime()) ? null : d.getTime();
}

function endOfDay(dateStr: string): number | null {
  if (!dateStr) return null;
  const d = new Date(`${dateStr}T23:59:59.999`);
  return Number.isNaN(d.getTime()) ? null : d.getTime();
}

function formatExportDate(value: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toISOString();
}

function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`;
  }
  return value;
}

function downloadSubscribersCsv(
  rows: Subscriber[],
  tab: Tab,
  dateFrom: string,
  dateTo: string,
) {
  const header = ["Email", "Status", "Created at", "Confirmed at"];
  const lines = [
    header.join(","),
    ...rows.map((s) =>
      [
        escapeCsvCell(s.email),
        escapeCsvCell(s.status),
        escapeCsvCell(formatExportDate(s.created_at)),
        escapeCsvCell(formatExportDate(s.confirmed_at)),
      ].join(","),
    ),
  ];
  // BOM so Excel opens UTF-8 correctly
  const csv = `\uFEFF${lines.join("\r\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  const range =
    dateFrom || dateTo
      ? `_${dateFrom || "start"}_to_${dateTo || "end"}`
      : "";
  a.href = url;
  a.download = `subscribers-${tab}${range}_${stamp}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminSubscribersList({
  subscribers,
}: AdminSubscribersListProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [tab, setTab] = useState<Tab>("confirmed");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const fromMs = startOfDay(dateFrom);
  const toMs = endOfDay(dateTo);

  const inDateRange = (createdAt: string) => {
    const t = new Date(createdAt).getTime();
    if (Number.isNaN(t)) return false;
    if (fromMs !== null && t < fromMs) return false;
    if (toMs !== null && t > toMs) return false;
    return true;
  };

  const dateScoped = useMemo(() => {
    if (fromMs === null && toMs === null) return subscribers;
    return subscribers.filter((s) => inDateRange(s.created_at));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fromMs/toMs capture range
  }, [subscribers, fromMs, toMs]);

  const confirmedCount = useMemo(
    () => dateScoped.filter((s) => s.status === "confirmed").length,
    [dateScoped],
  );
  const pendingCount = useMemo(
    () => dateScoped.filter((s) => s.status === "pending").length,
    [dateScoped],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dateScoped.filter((s) => {
      if (s.status !== tab) return false;
      if (!q) return true;
      return s.email.toLowerCase().includes(q);
    });
  }, [dateScoped, query, tab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(safePage * PAGE_SIZE, filtered.length);

  const pageIds = useMemo(() => pageItems.map((s) => s.id), [pageItems]);
  const selectedOnPage = pageIds.filter((id) => selectedIds.includes(id));
  const allPageSelected =
    pageIds.length > 0 && selectedOnPage.length === pageIds.length;
  const somePageSelected =
    selectedOnPage.length > 0 && selectedOnPage.length < pageIds.length;

  // Reset page on filter changes. Keep selection across search/date so
  // previously checked users are not cleared when refining the list.
  useEffect(() => {
    setPage(1);
  }, [tab, query, dateFrom, dateTo]);

  useEffect(() => {
    setSelectedIds([]);
  }, [tab]);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  function toggleOne(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function togglePage() {
    if (allPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
      return;
    }
    setSelectedIds((prev) => [...new Set([...prev, ...pageIds])]);
  }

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

    setSelectedIds((prev) => prev.filter((x) => x !== id));
    router.refresh();
  }

  async function handleBulkRemove() {
    if (selectedIds.length === 0) return;
    const label =
      selectedIds.length === 1
        ? "1 selected subscriber"
        : `${selectedIds.length} selected subscribers`;
    if (!window.confirm(`Remove ${label} from the briefing list?`)) return;

    setBulkBusy(true);
    setError("");
    const supabase = createClient();
    const { error: deleteError } = await supabase
      .from("subscribers")
      .delete()
      .in("id", selectedIds);
    setBulkBusy(false);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    setSelectedIds([]);
    router.refresh();
  }

  function handleDownload() {
    if (filtered.length === 0) {
      setError("Nothing to download for the current filters.");
      return;
    }
    setError("");
    downloadSubscribersCsv(filtered, tab, dateFrom, dateTo);
  }

  function clearDates() {
    setDateFrom("");
    setDateTo("");
  }

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "confirmed", label: "Confirmed", count: confirmedCount },
    { id: "pending", label: "Pending", count: pendingCount },
  ];

  const actionsDisabled = bulkBusy || busyId !== null;
  const hasDateFilter = Boolean(dateFrom || dateTo);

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

        <div className="flex w-full flex-col gap-4 sm:w-auto sm:items-end">
          <label className="w-full sm:min-w-[240px]">
            <span className="sr-only">Search subscribers</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search emails…"
              className="h-11 w-full border-0 border-b border-[#111]/20 bg-transparent font-inter text-base text-[#111] outline-none placeholder:text-[#111]/35 focus:border-[#111]/50"
            />
          </label>

          <div className="flex w-full flex-wrap items-end gap-3 sm:justify-end">
            <label className="flex flex-col gap-1">
              <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B665F]">
                From
              </span>
              <input
                type="date"
                value={dateFrom}
                max={dateTo || undefined}
                onChange={(e) => setDateFrom(e.target.value)}
                className="h-10 border border-[#111]/15 bg-transparent px-3 font-inter text-sm text-[#111] outline-none focus:border-[#111]/40"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B665F]">
                To
              </span>
              <input
                type="date"
                value={dateTo}
                min={dateFrom || undefined}
                onChange={(e) => setDateTo(e.target.value)}
                className="h-10 border border-[#111]/15 bg-transparent px-3 font-inter text-sm text-[#111] outline-none focus:border-[#111]/40"
              />
            </label>
            {hasDateFilter ? (
              <button
                type="button"
                onClick={clearDates}
                className="h-10 px-3 font-inter text-xs font-semibold uppercase tracking-[0.06em] text-[#6B665F] transition-opacity hover:opacity-70"
              >
                Clear dates
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleDownload}
              disabled={filtered.length === 0 || actionsDisabled}
              className="h-10 bg-[#111] px-4 font-inter text-xs font-semibold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Download Excel
            </button>
          </div>
        </div>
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
          {query.trim() || hasDateFilter
            ? "No subscribers match your filters."
            : tab === "pending"
              ? "No pending confirmations. People who subscribed but have not clicked the email link will appear here."
              : "No confirmed subscribers yet. After someone confirms their email, they will appear here."}
        </p>
      ) : (
        <div className="flex flex-col gap-8" role="tabpanel">
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[#111]/10 bg-[#FBFAF7] px-4 py-3">
            <label className="flex cursor-pointer items-center gap-3 font-inter text-sm text-[#111]">
              <input
                type="checkbox"
                checked={allPageSelected}
                ref={(el) => {
                  if (el) el.indeterminate = somePageSelected;
                }}
                onChange={togglePage}
                disabled={actionsDisabled}
                className="size-4 accent-[#111]"
              />
              <span>
                {allPageSelected ? "Deselect All" : "Select All"} (
                {pageItems.length})
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <p className="font-inter text-sm text-[#6B665F]">
                {selectedIds.length} selected
              </p>
              <button
                type="button"
                disabled={selectedIds.length === 0 || actionsDisabled}
                onClick={handleBulkRemove}
                className="h-10 bg-[#B3261E] px-4 font-inter text-xs font-semibold uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {bulkBusy ? "Removing…" : "Remove selected"}
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            {pageItems.map((subscriber, index) => {
              const checked = selectedIds.includes(subscriber.id);
              return (
                <div key={subscriber.id}>
                  <div className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-[auto_1fr_140px_auto] sm:items-center sm:gap-6">
                    <label className="flex cursor-pointer items-center">
                      <span className="sr-only">
                        Select {subscriber.email}
                      </span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleOne(subscriber.id)}
                        disabled={actionsDisabled}
                        className="size-4 accent-[#111]"
                      />
                    </label>
                    <p className="font-inter text-base text-[#111]">
                      {subscriber.email}
                    </p>
                    <p className="font-inter text-sm text-[#6B665F]">
                      {new Date(subscriber.created_at).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </p>
                    <button
                      type="button"
                      disabled={actionsDisabled}
                      onClick={() =>
                        handleDelete(subscriber.id, subscriber.email)
                      }
                      className="justify-self-start font-inter text-xs font-semibold uppercase tracking-[0.06em] text-[#B3261E] transition-opacity hover:opacity-70 disabled:opacity-40 sm:justify-self-end"
                    >
                      {busyId === subscriber.id ? "Removing…" : "Remove"}
                    </button>
                  </div>
                  {index < pageItems.length - 1 ? (
                    <div className="h-px w-full bg-[#111]/[0.08]" />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#111]/10 pt-6">
            <p className="font-inter text-sm text-[#6B665F]">
              Showing {rangeStart}–{rangeEnd} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1 || actionsDisabled}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="h-10 px-4 font-inter text-xs font-semibold uppercase tracking-[0.06em] text-[#111] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Previous
              </button>
              <p className="min-w-[5rem] text-center font-inter text-sm text-[#111]">
                {safePage} / {totalPages}
              </p>
              <button
                type="button"
                disabled={safePage >= totalPages || actionsDisabled}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="h-10 px-4 font-inter text-xs font-semibold uppercase tracking-[0.06em] text-[#111] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

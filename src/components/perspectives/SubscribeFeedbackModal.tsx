"use client";

import { useEffect } from "react";

type SubscribeFeedbackModalProps = {
  variant: "success" | "error";
  message: string;
  onClose: () => void;
};

export default function SubscribeFeedbackModal({
  variant,
  message,
  onClose,
}: SubscribeFeedbackModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const title =
    variant === "success" ? "Subscription received" : "Subscription failed";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111]/60 px-5 py-8"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="subscribe-feedback-title"
        className="w-full max-w-md border border-[#111]/10 bg-[#F4F0EA] px-6 py-8 shadow-lg sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-inter text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#C6A02C]">
          Briefings
        </p>
        <h2
          id="subscribe-feedback-title"
          className="mt-3 font-eb-garamond text-[clamp(1.75rem,4vw,2.25rem)] font-medium text-[#111]"
        >
          {title}
        </h2>
        <p
          className={`mt-4 font-inter text-base leading-[1.6] ${
            variant === "error" ? "text-[#B3261E]" : "text-[#111]/80"
          }`}
        >
          {message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-8 flex h-12 w-full items-center justify-center bg-[#111] font-inter text-xs font-semibold uppercase tracking-[0.08em] text-[#F4F0EA] transition-opacity hover:opacity-85"
        >
          Close
        </button>
      </div>
    </div>
  );
}

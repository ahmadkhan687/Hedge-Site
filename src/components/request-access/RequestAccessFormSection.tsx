"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { FadeIn, MotionButton, WordReveal } from "@/components/ui/text-reveal";
import { trackEvent } from "@/lib/gtm";

type ContactFormFields = {
  name: string;
  institution: string;
  role: string;
  contact: string;
  problem: string;
};

const initialForm: ContactFormFields = {
  name: "",
  institution: "",
  role: "",
  contact: "",
  problem: "",
};

const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? "";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      getResponse: (widgetId?: number) => string;
      reset: (widgetId?: number) => void;
      render: (
        container: string | HTMLElement,
        parameters: {
          sitekey: string;
          callback?: () => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => number;
    };
  }
}

function FormField({
  label,
  name,
  placeholder,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  name: keyof ContactFormFields;
  placeholder: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  multiline?: boolean;
}) {
  const inputClassName =
    "w-full border-0 border-b border-[#111]/[0.12] bg-transparent font-inter text-xl font-normal text-[#111] placeholder:text-[#111]/35 focus:border-[#111]/40 focus:outline-none";

  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor={name}
        className="font-inter text-base font-medium uppercase tracking-[2px] text-[#111]"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={8}
          className={`${inputClassName} resize-none pt-4`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${inputClassName} h-12`}
        />
      )}
    </div>
  );
}

type Status = "idle" | "sending" | "success" | "error";

export default function RequestAccessFormSection() {
  const [form, setForm] = useState<ContactFormFields>(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [captchaReady, setCaptchaReady] = useState(false);
  const captchaContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || !captchaReady || !captchaContainerRef.current) {
      return;
    }
    if (widgetIdRef.current !== null) return;
    if (!window.grecaptcha) return;

    window.grecaptcha.ready(() => {
      if (!captchaContainerRef.current || widgetIdRef.current !== null) return;
      widgetIdRef.current = window.grecaptcha!.render(
        captchaContainerRef.current,
        {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: () => {
            setStatus((prev) => (prev === "error" ? "idle" : prev));
            setErrorMessage("");
          },
          "expired-callback": () => {
            setStatus("error");
            setErrorMessage("Captcha expired. Please verify again.");
          },
          "error-callback": () => {
            setStatus("error");
            setErrorMessage(
              "Captcha failed to load. Please refresh and try again.",
            );
          },
        },
      );
    });
  }, [captchaReady]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  }

  function resetCaptcha() {
    if (widgetIdRef.current !== null && window.grecaptcha) {
      window.grecaptcha.reset(widgetIdRef.current);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name.trim() || !form.contact.trim()) {
      setStatus("error");
      setErrorMessage(
        "Please fill in at least your name and a way to reach you.",
      );
      return;
    }

    if (!RECAPTCHA_SITE_KEY) {
      setStatus("error");
      setErrorMessage("Captcha is not configured.");
      return;
    }

    const captchaToken =
      widgetIdRef.current !== null && window.grecaptcha
        ? window.grecaptcha.getResponse(widgetIdRef.current)
        : "";

    if (!captchaToken) {
      setStatus("error");
      setErrorMessage("Please complete the captcha.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          institution: form.institution.trim(),
          role: form.role.trim(),
          contact: form.contact.trim(),
          problem: form.problem.trim(),
          captchaToken,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
      } | null;

      if (response.ok && result?.ok) {
        setStatus("success");
        setForm(initialForm);
        resetCaptcha();
        trackEvent("request_access_success");
      } else {
        setStatus("error");
        setErrorMessage(
          result?.error || "Something went wrong. Please try again.",
        );
        resetCaptcha();
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Please check your connection and try again.",
      );
      resetCaptcha();
    }
  }

  return (
    <section className="bg-[#F4F0EA] px-5 py-16 sm:px-8 lg:px-[120px] lg:py-[100px]">
      {RECAPTCHA_SITE_KEY ? (
        <Script
          src="https://www.google.com/recaptcha/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setCaptchaReady(true)}
        />
      ) : null}

      <div className="mx-auto grid w-full max-w-[1488px] grid-cols-1 gap-12 lg:grid-cols-[420px_1fr] lg:gap-16">
        <div className="relative flex flex-col gap-8 pl-8">
          <div className="absolute bottom-0 left-0 top-0 w-[20px] bg-[#C6A02C]" />

          <p className="font-inter text-sm font-medium uppercase text-[#111]">
            What happens
          </p>

          <WordReveal
            as="h2"
            className="font-eb-garamond text-[clamp(2rem,4vw,56px)] font-semibold italic leading-[1.1] text-[#111]"
            segments={[{ text: "Request a briefing." }]}
          />

          <div className="flex flex-col gap-3">
            <p className="font-inter text-base font-normal leading-[1.6] text-[#111]">
              Tell us what you need. Our team will review your request and
              contact you to discuss the next steps.
            </p>

            <div className="h-px w-full bg-[#111]/[0.12]" />
          </div>
        </div>

        <FadeIn as="div">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
              <FormField
                label="Name"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
              />
              <FormField
                label="Organisation"
                name="institution"
                placeholder="Institution / Brand"
                value={form.institution}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
              <FormField
                label="Role"
                name="role"
                placeholder="Role / Title"
                value={form.role}
                onChange={handleChange}
              />
              <FormField
                label="A secure way to reach you"
                name="contact"
                placeholder="Email or secure contact"
                value={form.contact}
                onChange={handleChange}
              />
            </div>

            <FormField
              label="What would you like to talk about?"
              name="problem"
              placeholder="Bring us the challenge your brand or organisation needs to solve."
              value={form.problem}
              onChange={handleChange}
              multiline
            />

            <div className="flex flex-col gap-3">
              <p className="font-inter text-base font-medium uppercase tracking-[2px] text-[#111]">
                Verification
              </p>
              {RECAPTCHA_SITE_KEY ? (
                <div ref={captchaContainerRef} />
              ) : (
                <p className="font-inter text-sm text-[#B3261E]">
                  Add NEXT_PUBLIC_RECAPTCHA_SITE_KEY to enable captcha.
                </p>
              )}
            </div>

            {status === "success" && (
              <p
                role="status"
                className="border border-[#111]/15 bg-[#FBFAF7] px-5 py-4 font-inter text-base text-[#111]"
              >
                Thank you. Our team will review your request and be in touch.
              </p>
            )}

            {status === "error" && errorMessage && (
              <p
                role="alert"
                className="border border-[#B3261E]/30 bg-[#B3261E]/5 px-5 py-4 font-inter text-base text-[#B3261E]"
              >
                {errorMessage}
              </p>
            )}

            <MotionButton
              type="submit"
              disabled={status === "sending"}
              hoverScale={1.02}
              tapScale={0.9}
              className="mt-4 flex h-14 w-full items-center justify-center bg-[#C6A02C] font-inter text-sm font-semibold uppercase tracking-[2px] text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Request a briefing"}
            </MotionButton>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}

type RecaptchaVerifyResponse = {
  success?: boolean;
  "error-codes"?: string[];
};

/**
 * Verify a Google reCAPTCHA v2 token server-side.
 * Never expose RECAPTCHA_SECRET_KEY to the client.
 */
export async function verifyRecaptchaToken(
  token: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const secret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: false, error: "Captcha is not configured." };
  }

  const trimmed = token.trim();
  if (!trimmed) {
    return { ok: false, error: "Please complete the captcha." };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: trimmed,
    });

    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      },
    );

    const result = (await response.json()) as RecaptchaVerifyResponse;
    if (!result.success) {
      return { ok: false, error: "Captcha verification failed. Please try again." };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Unable to verify captcha right now." };
  }
}

"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Link } from "@/i18n/navigation";
import { sendContactMessage } from "@/lib/email/web3forms";
import { validateContactInput } from "@/lib/validation/contact";

const fieldClass =
  "mt-2 w-full border border-line/60 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/60 transition focus:border-primary";

const labelClass =
  "text-[9px] font-medium uppercase tracking-[0.28em] text-primary";

const errorClass = "mt-1.5 text-[10px] font-light leading-relaxed text-primary";

type FieldErrors = Partial<
  Record<"name" | "email" | "message" | "consent", string>
>;

export default function ContactForm() {
  const t = useTranslations("contact");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSending, setIsSending] = useState(false);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) {
      return;
    }

    const validationCodes = validateContactInput({
      name,
      email,
      message,
      consent: accepted,
    });

    if (validationCodes.length > 0) {
      const nextErrors: FieldErrors = {};

      for (const code of validationCodes) {
        if (code === "invalid_name") {
          nextErrors.name = t("nameError");
        } else if (code === "invalid_email") {
          nextErrors.email = t("emailError");
        } else if (code === "invalid_message") {
          nextErrors.message = t("messageError");
        } else if (code === "consent_required") {
          nextErrors.consent = t("consentError");
        }
      }

      setErrors(nextErrors);
      toast.error(t("validationError"));
      return;
    }

    // Honeypot: si el campo oculto viene relleno, no enviamos nada.
    if (website.trim()) {
      return;
    }

    setErrors({});
    setIsSending(true);

    try {
      await sendContactMessage({
        name,
        email,
        message,
        consent: accepted,
      });

      toast.success(t("success"));
      setName("");
      setEmail("");
      setMessage("");
      setAccepted(false);
      setWebsite("");
      setErrors({});
    } catch (error) {
      console.error(
        "Contact form email failed:",
        error instanceof Error ? error.message : "unknown error",
      );
      toast.error(t("error"));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSending}
      className="space-y-5"
    >
      {/* Honeypot anti-spam: invisible para personas, visible para bots */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>{t("name")}</span>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            placeholder={t("namePlaceholder")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="contact-name-error" role="alert" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </label>

        <label className="block">
          <span className={labelClass}>{t("email")}</span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            placeholder={t("emailPlaceholder")}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="contact-email-error" role="alert" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>{t("message")}</span>
        <textarea
          name="message"
          required
          rows={5}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            clearError("message");
          }}
          placeholder={t("messagePlaceholder")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={`${fieldClass} resize-none`}
        />
        {errors.message ? (
          <p id="contact-message-error" role="alert" className={errorClass}>
            {errors.message}
          </p>
        ) : null}
      </label>

      <div>
        <label className="flex items-start gap-3 text-[11px] font-light leading-relaxed text-foreground/60">
          <input
            type="checkbox"
            name="privacy-consent"
            required
            checked={accepted}
            onChange={(event) => {
              setAccepted(event.target.checked);
              clearError("consent");
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "contact-consent-error" : undefined
            }
            className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
          />
          <span>
            {t.rich("privacyConsent", {
              link: (chunks) => (
                <Link
                  href="/legal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-line/60 underline-offset-4 transition hover:text-primary"
                >
                  {chunks}
                </Link>
              ),
            })}
          </span>
        </label>
        {errors.consent ? (
          <p id="contact-consent-error" role="alert" className={errorClass}>
            {errors.consent}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSending}
        className="inline-flex w-full items-center justify-center gap-2 border border-primary bg-primary px-6 py-3.5 text-[9px] font-medium uppercase tracking-[0.32em] text-background transition hover:bg-transparent hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSending ? (
          <>
            <Loader2
              className="h-3.5 w-3.5 animate-spin"
              aria-hidden="true"
            />
            {t("submitting")}
          </>
        ) : (
          t("submit")
        )}
      </button>

      <p className="text-[11px] font-light leading-relaxed text-foreground/60">
        {t("note")}
      </p>

      <p className="text-[11px] font-light leading-relaxed text-foreground/60">
        {t("privacy")}
      </p>
    </form>
  );
}

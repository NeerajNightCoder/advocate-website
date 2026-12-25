"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { submitContactInquiry } from "./actions";
import {
  initialContactFormState,
  type ContactField,
} from "./form-types";

const submitButtonClass =
  "inline-flex min-h-11 w-full items-center justify-center rounded-full bg-apple-link px-6 text-[17px] text-white transition-[background-color,opacity] duration-200 hover:bg-[var(--apple-link-hover)] active:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto";

const inputClass =
  "mt-2 w-full rounded-xl border border-apple-border bg-apple-bg px-4 py-3 text-[15px] text-apple-label outline-none transition-colors placeholder:text-apple-tertiary focus:border-apple-link focus:ring-2 focus:ring-apple-link/20";
const labelClass = "block text-[13px] font-medium text-apple-label";
const errorClass = "mt-1.5 text-[13px] text-red-600";

export function ContactForm() {
  const [formKey, setFormKey] = useState(0);

  return (
    <ContactFormFields
      key={formKey}
      onSendAnother={() => setFormKey((current) => current + 1)}
    />
  );
}

function ContactFormFields({ onSendAnother }: { onSendAnother: () => void }) {
  const t = useTranslations("contact");
  const [state, formAction, isPending] = useActionState(
    submitContactInquiry,
    initialContactFormState,
  );

  if (state.status === "success") {
    return (
      <div className="text-center" role="status">
        <h2 className="apple-subhead">{t("form.successTitle")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-apple-secondary">
          {t("form.successBody")}
        </p>
        <p className="mt-8">
          <button type="button" onClick={onSendAnother} className={submitButtonClass}>
            {t("form.sendAnother")}
          </button>
        </p>
      </div>
    );
  }

  const errorMessage = (field: ContactField) => {
    if (state.status !== "error") return undefined;
    const code = state.fieldErrors[field];
    return code ? t(`form.errors.${code}`) : undefined;
  };

  const submittedValues = state.status === "error" ? state.values : undefined;

  const renderError = (field: ContactField) => {
    const message = errorMessage(field);
    return message ? (
      <p id={`${field}-error`} className={errorClass}>
        {message}
      </p>
    ) : null;
  };

  return (
    <form
      key={
        submittedValues
          ? `${submittedValues.fullName}|${submittedValues.contactDetail}|${submittedValues.query}`
          : "idle"
      }
      action={formAction}
      className="space-y-6"
    >
      <p className="text-[13px] text-apple-tertiary">{t("form.requiredHint")}</p>

      {state.status === "error" && state.formError ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] leading-relaxed text-red-700"
        >
          {state.formError === "rateLimited"
            ? t("form.rateLimitedBanner")
            : t("form.errorBanner")}
        </p>
      ) : null}

      <div>
        <label htmlFor="fullName" className={labelClass}>
          {t("form.fullName")} *
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          maxLength={200}
          autoComplete="name"
          defaultValue={submittedValues?.fullName ?? ""}
          className={inputClass}
          aria-invalid={Boolean(errorMessage("fullName"))}
          aria-describedby={errorMessage("fullName") ? "fullName-error" : undefined}
        />
        {renderError("fullName")}
      </div>

      <div>
        <label htmlFor="contactDetail" className={labelClass}>
          {t("form.contactDetail")} *
        </label>
        <input
          id="contactDetail"
          name="contactDetail"
          type="tel"
          required
          maxLength={80}
          autoComplete="tel"
          defaultValue={submittedValues?.contactDetail ?? ""}
          className={inputClass}
          aria-invalid={Boolean(errorMessage("contactDetail"))}
          aria-describedby={
            errorMessage("contactDetail") ? "contactDetail-error" : undefined
          }
        />
        {renderError("contactDetail")}
      </div>

      <div>
        <label htmlFor="query" className={labelClass}>
          {t("form.query")} *
        </label>
        <textarea
          id="query"
          name="query"
          required
          maxLength={5000}
          rows={6}
          defaultValue={submittedValues?.query ?? ""}
          className={inputClass}
          aria-invalid={Boolean(errorMessage("query"))}
          aria-describedby={errorMessage("query") ? "query-error" : undefined}
        />
        {renderError("query")}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={submitButtonClass}
      >
        {isPending ? t("form.submitting") : t("form.submit")}
      </button>
    </form>
  );
}

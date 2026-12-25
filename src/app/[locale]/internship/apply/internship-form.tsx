"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { submitInternshipApplication } from "./actions";
import {
  initialInternshipFormState,
  type InternshipField,
} from "./form-types";

const inputClass =
  "mt-2 w-full rounded-xl border border-apple-border bg-apple-bg px-4 py-3 text-[15px] text-apple-label outline-none transition-colors placeholder:text-apple-tertiary focus:border-apple-link focus:ring-2 focus:ring-apple-link/20";
const fileInputClass =
  "mt-2 block w-full rounded-xl border border-apple-border bg-apple-bg px-4 py-3 text-[15px] text-apple-label file:mr-4 file:rounded-full file:border-0 file:bg-apple-fill file:px-4 file:py-1.5 file:text-[13px] file:font-medium file:text-apple-label hover:file:bg-[#d9d9de]";
const labelClass = "block text-[13px] font-medium text-apple-label";
const errorClass = "mt-1.5 text-[13px] text-red-600";
const acceptedFileTypes =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function InternshipForm() {
  const t = useTranslations("internshipApplication");
  const [state, formAction, isPending] = useActionState(
    submitInternshipApplication,
    initialInternshipFormState,
  );

  if (state.status === "success") {
    return (
      <div className="text-center" role="status">
        <h2 className="apple-subhead">{t("form.successTitle")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-apple-secondary">
          {t("form.successBody")}
        </p>
        <p className="mt-8">
          <ButtonLink href="/internship">{t("form.successLink")}</ButtonLink>
        </p>
      </div>
    );
  }

  const errorMessage = (field: InternshipField) => {
    if (state.status !== "error") return undefined;
    const code = state.fieldErrors[field];
    return code ? t(`form.errors.${code}`) : undefined;
  };

  const renderError = (field: InternshipField) => {
    const message = errorMessage(field);
    return message ? (
      <p id={`${field}-error`} className={errorClass}>
        {message}
      </p>
    ) : null;
  };

  return (
    <form action={formAction} className="space-y-6">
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

      <div className="grid gap-5 md:grid-cols-2">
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
            className={inputClass}
            aria-invalid={Boolean(errorMessage("fullName"))}
            aria-describedby={errorMessage("fullName") ? "fullName-error" : undefined}
          />
          {renderError("fullName")}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            {t("form.email")} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={320}
            autoComplete="email"
            className={inputClass}
            aria-invalid={Boolean(errorMessage("email"))}
            aria-describedby={errorMessage("email") ? "email-error" : undefined}
          />
          {renderError("email")}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            {t("form.phone")} *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            maxLength={40}
            autoComplete="tel"
            className={inputClass}
            aria-invalid={Boolean(errorMessage("phone"))}
            aria-describedby={errorMessage("phone") ? "phone-error" : undefined}
          />
          {renderError("phone")}
        </div>

        <div>
          <label htmlFor="cityState" className={labelClass}>
            {t("form.cityState")}
          </label>
          <input
            id="cityState"
            name="cityState"
            type="text"
            maxLength={200}
            autoComplete="address-level2"
            className={inputClass}
            aria-invalid={Boolean(errorMessage("cityState"))}
            aria-describedby={
              errorMessage("cityState") ? "cityState-error" : undefined
            }
          />
          {renderError("cityState")}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="college" className={labelClass}>
            {t("form.college")} *
          </label>
          <input
            id="college"
            name="college"
            type="text"
            required
            maxLength={300}
            autoComplete="organization"
            className={inputClass}
            aria-invalid={Boolean(errorMessage("college"))}
            aria-describedby={errorMessage("college") ? "college-error" : undefined}
          />
          {renderError("college")}
        </div>

        <div>
          <label htmlFor="courseYear" className={labelClass}>
            {t("form.courseYear")} *
          </label>
          <input
            id="courseYear"
            name="courseYear"
            type="text"
            required
            maxLength={200}
            placeholder={t("form.courseYearPlaceholder")}
            className={inputClass}
            aria-invalid={Boolean(errorMessage("courseYear"))}
            aria-describedby={
              errorMessage("courseYear") ? "courseYear-error" : undefined
            }
          />
          {renderError("courseYear")}
        </div>

        <div>
          <label htmlFor="availabilityPeriod" className={labelClass}>
            {t("form.availabilityPeriod")} *
          </label>
          <input
            id="availabilityPeriod"
            name="availabilityPeriod"
            type="text"
            required
            maxLength={200}
            placeholder={t("form.availabilityPeriodPlaceholder")}
            className={inputClass}
            aria-invalid={Boolean(errorMessage("availabilityPeriod"))}
            aria-describedby={
              errorMessage("availabilityPeriod")
                ? "availabilityPeriod-error"
                : undefined
            }
          />
          {renderError("availabilityPeriod")}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="availabilityPreference" className={labelClass}>
            {t("form.availabilityPreference")} *
          </label>
          <select
            id="availabilityPreference"
            name="availabilityPreference"
            required
            defaultValue=""
            className={inputClass}
            aria-invalid={Boolean(errorMessage("availabilityPreference"))}
            aria-describedby={
              errorMessage("availabilityPreference")
                ? "availabilityPreference-error"
                : undefined
            }
          >
            <option value="" disabled>
              {t("form.preferencePlaceholder")}
            </option>
            <option value="full-time">{t("form.preferenceFullTime")}</option>
            <option value="part-time">{t("form.preferencePartTime")}</option>
            <option value="flexible">{t("form.preferenceFlexible")}</option>
          </select>
          {renderError("availabilityPreference")}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="coverLetter" className={labelClass}>
            {t("form.coverLetter")}
          </label>
          <textarea
            id="coverLetter"
            name="coverLetter"
            maxLength={5000}
            rows={6}
            className={inputClass}
            aria-invalid={Boolean(errorMessage("coverLetter"))}
            aria-describedby={
              errorMessage("coverLetter") ? "coverLetter-error" : undefined
            }
          />
          {renderError("coverLetter")}
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="cvFile" className={labelClass}>
            {t("form.cvFile")}
          </label>
          <p className="mt-1 text-[13px] leading-relaxed text-apple-tertiary">
            {t("form.cvFileHint")}
          </p>
          <input
            id="cvFile"
            name="cvFile"
            type="file"
            accept={acceptedFileTypes}
            className={fileInputClass}
            aria-invalid={Boolean(errorMessage("cvFile"))}
            aria-describedby={errorMessage("cvFile") ? "cvFile-error" : undefined}
          />
          {renderError("cvFile")}
        </div>

        <div>
          <label htmlFor="writingSampleFile" className={labelClass}>
            {t("form.writingSampleFile")} *
          </label>
          <p className="mt-1 text-[13px] leading-relaxed text-apple-tertiary">
            {t("form.writingSampleFileHint")}
          </p>
          <input
            id="writingSampleFile"
            name="writingSampleFile"
            type="file"
            required
            accept={acceptedFileTypes}
            className={fileInputClass}
            aria-invalid={Boolean(errorMessage("writingSampleFile"))}
            aria-describedby={
              errorMessage("writingSampleFile")
                ? "writingSampleFile-error"
                : undefined
            }
          />
          {renderError("writingSampleFile")}
        </div>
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
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-apple-link px-6 text-[17px] text-white transition-[background-color,opacity] duration-200 hover:bg-[var(--apple-link-hover)] active:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isPending ? t("form.submitting") : t("form.submit")}
      </button>
    </form>
  );
}

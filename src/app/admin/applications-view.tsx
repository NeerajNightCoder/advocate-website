"use client";

import { useState } from "react";
import {
  getSafeMailtoHref,
  getSafeSupabaseDocumentHref,
  getSafeTelHref,
} from "@/lib/security/safe-url";
import type { InternshipApplication } from "./application-types";

const statusStyles: Record<string, string> = {
  new: "bg-blue-50 text-blue-700",
  reviewed: "bg-amber-50 text-amber-700",
  shortlisted: "bg-green-50 text-green-700",
  rejected: "bg-red-50 text-red-700",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function AdminApplicationsView({
  applications,
}: {
  applications: InternshipApplication[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected =
    applications.find((application) => application.id === selectedId) ??
    null;
  const mailtoHref = selected ? getSafeMailtoHref(selected.email) : null;
  const telHref = selected ? getSafeTelHref(selected.phone) : null;
  const cvHref = selected?.cv_url
    ? getSafeSupabaseDocumentHref(selected.cv_url)
    : null;
  const writingSampleHref = selected?.writing_sample_url
    ? getSafeSupabaseDocumentHref(selected.writing_sample_url)
    : null;

  if (applications.length === 0) {
    return (
      <div className="rounded-3xl bg-apple-bg p-10 text-center ring-1 ring-black/5">
        <h2 className="text-lg font-semibold tracking-tight text-apple-label">
          No applications yet
        </h2>
        <p className="mt-2 text-sm text-apple-secondary">
          New internship form submissions will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(340px,390px)_minmax(0,1fr)] lg:items-start">
      <section
        className={selected ? "hidden lg:block" : "block"}
        aria-label="Applications"
      >
        <p className="mb-3 text-sm text-apple-secondary">
          <span className="font-medium text-apple-label">
            {applications.length}
          </span>{" "}
          application{applications.length === 1 ? "" : "s"}
        </p>
        <ul className="space-y-3 lg:max-h-[calc(100vh-9.5rem)] lg:overflow-y-auto lg:pr-1">
          {applications.map((application) => {
            const active = application.id === selectedId;
            return (
              <li key={application.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(application.id)}
                  className={`w-full rounded-2xl bg-apple-bg p-4 text-left ring-1 transition-colors ${
                    active
                      ? "ring-2 ring-apple-link"
                      : "ring-black/5 hover:ring-black/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold text-apple-label">
                        {application.full_name}
                      </p>
                      <p className="mt-1 truncate text-[13px] text-apple-secondary">
                        {application.college}
                      </p>
                      <p className="mt-0.5 truncate text-[13px] text-apple-tertiary">
                        {application.course_year}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
                        statusStyles[application.status] ??
                        "bg-apple-fill text-apple-secondary"
                      }`}
                    >
                      {application.status}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-apple-tertiary">
                    {formatDate(application.created_at)}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className={selected ? "block" : "hidden lg:block"}
        aria-label="Application details"
      >
        {selected ? (
          <article className="rounded-3xl bg-apple-bg p-6 ring-1 ring-black/5 md:p-8 lg:sticky lg:top-6">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="mb-5 inline-flex items-center gap-1 text-sm text-apple-link hover:underline lg:hidden"
            >
              ← Back to applications
            </button>

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-apple-label">
                  {selected.full_name}
                </h2>
                <p className="mt-1 text-sm text-apple-tertiary">
                  Submitted {formatDate(selected.created_at)}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                  statusStyles[selected.status] ??
                  "bg-apple-fill text-apple-secondary"
                }`}
              >
                {selected.status}
              </span>
            </div>

            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  Email
                </dt>
                <dd className="mt-1 break-all text-[15px] leading-relaxed">
                  {mailtoHref ? (
                    <a
                      href={mailtoHref}
                      className="text-apple-link hover:underline"
                    >
                      {selected.email}
                    </a>
                  ) : (
                    selected.email
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  Phone
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed">
                  {telHref ? (
                    <a
                      href={telHref}
                      className="text-apple-link hover:underline"
                    >
                      {selected.phone}
                    </a>
                  ) : (
                    selected.phone
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  City / State
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-apple-secondary">
                  {selected.city_state || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  College / University
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-apple-secondary">
                  {selected.college}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  Course and year
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-apple-secondary">
                  {selected.course_year}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  Availability
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-apple-secondary">
                  {selected.availability_period}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  Preference
                </dt>
                <dd className="mt-1 text-[15px] capitalize leading-relaxed text-apple-secondary">
                  {selected.availability_preference.replace("-", " ")}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <h3 className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                Cover letter
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-apple-secondary">
                {selected.cover_letter || "Not provided"}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                Documents
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {cvHref ? (
                  <a
                    href={cvHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center rounded-full bg-apple-fill px-5 text-sm font-medium text-apple-label transition-colors hover:bg-[#d9d9de]"
                  >
                    Open CV
                  </a>
                ) : (
                  <p className="text-[15px] text-apple-secondary">
                    {selected.cv_url ? "CV unavailable" : "CV not provided"}
                  </p>
                )}
                {writingSampleHref ? (
                  <a
                    href={writingSampleHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center rounded-full bg-apple-fill px-5 text-sm font-medium text-apple-label transition-colors hover:bg-[#d9d9de]"
                  >
                    Open writing sample
                  </a>
                ) : (
                  <p className="text-[15px] text-apple-secondary">
                    {selected.writing_sample_url
                      ? "Writing sample unavailable"
                      : "Writing sample not provided"}
                  </p>
                )}
              </div>
            </div>
          </article>
        ) : (
          <div className="rounded-3xl bg-apple-bg p-10 text-center ring-1 ring-black/5 lg:sticky lg:top-6">
            <p className="text-[15px] font-medium text-apple-label">
              Select an application
            </p>
            <p className="mt-2 text-sm text-apple-secondary">
              Click a card to view the applicant&apos;s full details and
              uploaded documents.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

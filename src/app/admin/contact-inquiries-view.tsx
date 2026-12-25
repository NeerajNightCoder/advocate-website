"use client";

import { useState } from "react";
import { getSafeTelHref } from "@/lib/security/safe-url";
import type { ContactInquiry } from "./contact-inquiry-types";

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

export function AdminContactInquiriesView({
  inquiries,
}: {
  inquiries: ContactInquiry[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected =
    inquiries.find((inquiry) => inquiry.id === selectedId) ?? null;
  const contactHref = selected
    ? getSafeTelHref(selected.contact_detail)
    : null;

  if (inquiries.length === 0) {
    return (
      <div className="rounded-3xl bg-apple-bg p-10 text-center ring-1 ring-black/5">
        <h2 className="text-lg font-semibold tracking-tight text-apple-label">
          No contact requests yet
        </h2>
        <p className="mt-2 text-sm text-apple-secondary">
          New contact form submissions will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(340px,390px)_minmax(0,1fr)] lg:items-start">
      <section
        className={selected ? "hidden lg:block" : "block"}
        aria-label="Contact requests"
      >
        <p className="mb-3 text-sm text-apple-secondary">
          <span className="font-medium text-apple-label">{inquiries.length}</span>{" "}
          request{inquiries.length === 1 ? "" : "s"}
        </p>
        <ul className="space-y-3 lg:max-h-[calc(100vh-9.5rem)] lg:overflow-y-auto lg:pr-1">
          {inquiries.map((inquiry) => {
            const active = inquiry.id === selectedId;
            return (
              <li key={inquiry.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(inquiry.id)}
                  className={`w-full rounded-2xl bg-apple-bg p-4 text-left ring-1 transition-colors ${
                    active
                      ? "ring-2 ring-apple-link"
                      : "ring-black/5 hover:ring-black/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold text-apple-label">
                        {inquiry.full_name}
                      </p>
                      <p className="mt-1 truncate text-[13px] text-apple-secondary">
                        {inquiry.contact_detail}
                      </p>
                      <p className="mt-0.5 truncate text-[13px] text-apple-tertiary">
                        {inquiry.query}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
                        statusStyles[inquiry.status] ??
                        "bg-apple-fill text-apple-secondary"
                      }`}
                    >
                      {inquiry.status}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-apple-tertiary">
                    {formatDate(inquiry.created_at)}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className={selected ? "block" : "hidden lg:block"}
        aria-label="Contact request details"
      >
        {selected ? (
          <article className="rounded-3xl bg-apple-bg p-6 ring-1 ring-black/5 md:p-8 lg:sticky lg:top-6">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="mb-5 inline-flex items-center gap-1 text-sm text-apple-link hover:underline lg:hidden"
            >
              ← Back to requests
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

            <dl className="mt-6 grid gap-5">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                  Contact detail / WhatsApp
                </dt>
                <dd className="mt-1 text-[15px] leading-relaxed">
                  {contactHref ? (
                    <a
                      href={contactHref}
                      className="text-apple-link hover:underline"
                    >
                      {selected.contact_detail}
                    </a>
                  ) : (
                    selected.contact_detail
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <h3 className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                Query
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-apple-secondary">
                {selected.query}
              </p>
            </div>
          </article>
        ) : (
          <div className="rounded-3xl bg-apple-bg p-10 text-center ring-1 ring-black/5 lg:sticky lg:top-6">
            <p className="text-[15px] font-medium text-apple-label">
              Select a request
            </p>
            <p className="mt-2 text-sm text-apple-secondary">
              Click a card to view the full contact request.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

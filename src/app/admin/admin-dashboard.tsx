"use client";

import { useState } from "react";
import type { InternshipApplication } from "./application-types";
import { AdminApplicationsView } from "./applications-view";
import type { ContactInquiry } from "./contact-inquiry-types";
import { AdminContactInquiriesView } from "./contact-inquiries-view";

type AdminTab = "internship" | "contact";

export function AdminDashboard({
  applications,
  inquiries,
  applicationsError,
  inquiriesError,
}: {
  applications: InternshipApplication[];
  inquiries: ContactInquiry[];
  applicationsError: boolean;
  inquiriesError: boolean;
}) {
  const [tab, setTab] = useState<AdminTab>("internship");

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("internship")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            tab === "internship"
              ? "bg-apple-label text-white"
              : "bg-apple-bg text-apple-label ring-1 ring-black/5 hover:bg-apple-fill"
          }`}
        >
          Internship applications
        </button>
        <button
          type="button"
          onClick={() => setTab("contact")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            tab === "contact"
              ? "bg-apple-label text-white"
              : "bg-apple-bg text-apple-label ring-1 ring-black/5 hover:bg-apple-fill"
          }`}
        >
          Contact requests
        </button>
      </div>

      {tab === "internship" ? (
        applicationsError ? (
          <p
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
          >
            Could not load applications right now. Please refresh and try again.
          </p>
        ) : (
          <AdminApplicationsView applications={applications} />
        )
      ) : inquiriesError ? (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
        >
          Could not load contact requests right now. Please refresh and try again.
        </p>
      ) : (
        <AdminContactInquiriesView inquiries={inquiries} />
      )}
    </div>
  );
}

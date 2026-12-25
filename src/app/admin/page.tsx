import { redirect } from "next/navigation";
import {
  createInternshipDocumentSignedUrl,
  INTERNSHIP_DOCUMENTS_BUCKET,
} from "@/lib/supabase/documents";
import {
  createSupabaseAuthServerClient,
  hasSupabaseConfig,
  isAdminUser,
} from "@/lib/supabase/auth-server";
import { signOutAdmin } from "./actions";
import { AdminDashboard } from "./admin-dashboard";
import type { InternshipApplication } from "./application-types";
import type { ContactInquiry } from "./contact-inquiry-types";
import { AdminConfigError } from "./config-error";

export const instant = false;

export default async function AdminPage() {
  if (!hasSupabaseConfig()) {
    return <AdminConfigError />;
  }

  const supabase = await createSupabaseAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  if (!isAdminUser(user)) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  const [
    { data: applicationData, error: applicationsError },
    { data: inquiryData, error: inquiriesError },
  ] = await Promise.all([
    supabase
      .from("internship_applications")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  const applications = await Promise.all(
    ((applicationData ?? []) as InternshipApplication[]).map(
      async (application) => ({
        ...application,
        cv_url:
          (await createInternshipDocumentSignedUrl(
            (path, expiresIn) =>
              supabase.storage
                .from(INTERNSHIP_DOCUMENTS_BUCKET)
                .createSignedUrl(path, expiresIn),
            application.cv_url,
          )) ?? application.cv_url,
        writing_sample_url:
          (await createInternshipDocumentSignedUrl(
            (path, expiresIn) =>
              supabase.storage
                .from(INTERNSHIP_DOCUMENTS_BUCKET)
                .createSignedUrl(path, expiresIn),
            application.writing_sample_url,
          )) ?? application.writing_sample_url,
      }),
    ),
  );
  const inquiries = (inquiryData ?? []) as ContactInquiry[];

  return (
    <div className="min-h-screen bg-apple-muted">
      <header className="border-b border-black/5 bg-apple-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
              Chambers admin
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-apple-label">
              Requests
            </h1>
          </div>
          <form action={signOutAdmin} className="flex items-center gap-3">
            <span className="hidden text-xs text-apple-tertiary sm:inline">
              {user.email}
            </span>
            <button
              type="submit"
              className="rounded-full bg-apple-fill px-4 py-2 text-sm text-apple-label transition-colors hover:bg-[#d9d9de]"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <AdminDashboard
          applications={applications}
          inquiries={inquiries}
          applicationsError={Boolean(applicationsError)}
          inquiriesError={Boolean(inquiriesError)}
        />
      </main>
    </div>
  );
}

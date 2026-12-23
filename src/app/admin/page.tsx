import { redirect } from "next/navigation";
import {
  createSupabaseAuthServerClient,
  hasSupabaseConfig,
  isAdminUser,
} from "@/lib/supabase/auth-server";
import { signOutAdmin } from "./actions";
import type { InternshipApplication } from "./application-types";
import { AdminApplicationsView } from "./applications-view";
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

  const { data, error } = await supabase
    .from("internship_applications")
    .select("*")
    .order("created_at", { ascending: false });

  const applications = (data ?? []) as InternshipApplication[];

  return (
    <div className="min-h-screen bg-apple-muted">
      <header className="border-b border-black/5 bg-apple-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
              Chambers admin
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-apple-label">
              Internship applications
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
        {error ? (
          <p
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
          >
            Could not load applications right now. Please refresh and try again.
          </p>
        ) : (
          <AdminApplicationsView applications={applications} />
        )}
      </main>
    </div>
  );
}

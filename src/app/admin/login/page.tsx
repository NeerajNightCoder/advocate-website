import { redirect } from "next/navigation";
import {
  createSupabaseAuthServerClient,
  hasSupabaseConfig,
  isAdminUser,
} from "@/lib/supabase/auth-server";
import { AdminConfigError } from "../config-error";
import { AdminLoginForm } from "./login-form";

export const instant = false;

export default async function AdminLoginPage() {
  if (!hasSupabaseConfig()) {
    return <AdminConfigError />;
  }

  const supabase = await createSupabaseAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isAdminUser(user)) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-apple-bg p-8 shadow-sm ring-1 ring-black/5">
        <p className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
          Chambers admin
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-apple-label">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-apple-secondary">
          Use your admin account to review internship applications and contact requests.
        </p>
        <AdminLoginForm />
      </div>
    </main>
  );
}

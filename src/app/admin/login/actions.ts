"use server";

import { redirect } from "next/navigation";
import {
  createSupabaseAuthServerClient,
  hasSupabaseConfig,
  isAdminUser,
} from "@/lib/supabase/auth-server";
import type { AdminLoginState } from "./state";

export async function signInAdmin(
  _prevState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "required" };
  }

  if (!hasSupabaseConfig()) {
    return { error: "invalid" };
  }

  const supabase = await createSupabaseAuthServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: "invalid" };
  }

  if (!isAdminUser(data.user)) {
    await supabase.auth.signOut();
    return { error: "not_admin" };
  }

  redirect("/admin");
}

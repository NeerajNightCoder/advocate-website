"use server";

import { redirect } from "next/navigation";
import {
  createSupabaseAuthServerClient,
  hasSupabaseConfig,
} from "@/lib/supabase/auth-server";

export async function signOutAdmin() {
  if (hasSupabaseConfig()) {
    const supabase = await createSupabaseAuthServerClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

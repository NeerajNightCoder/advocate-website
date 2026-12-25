"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { getClientIp } from "@/lib/security/client-ip";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { sanitizePlainText } from "@/lib/security/sanitize";
import {
  createSupabaseAuthServerClient,
  hasSupabaseConfig,
  isAdminUser,
} from "@/lib/supabase/auth-server";
import type { AdminLoginState } from "./state";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 5;

const loginSchema = z.object({
  email: z.string().email().max(320),
  password: z.string().min(1).max(256),
});

export async function signInAdmin(
  _prevState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");
  const email = sanitizePlainText(
    typeof emailValue === "string" ? emailValue : "",
  );
  const password = typeof passwordValue === "string" ? passwordValue : "";

  if (!email || !password) {
    return { error: "required" };
  }

  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return { error: "invalid" };
  }

  const clientIp = await getClientIp();
  if (!consumeRateLimit(`admin-login:${clientIp}`, LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS)) {
    return { error: "rate_limited" };
  }

  if (!hasSupabaseConfig()) {
    return { error: "invalid" };
  }

  const supabase = await createSupabaseAuthServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return { error: "invalid" };
  }

  if (!isAdminUser(data.user)) {
    await supabase.auth.signOut();
    return { error: "invalid" };
  }

  redirect("/admin");
}

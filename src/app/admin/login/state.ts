export type AdminLoginError = "required" | "invalid" | "rate_limited";

export type AdminLoginState = { error: AdminLoginError | null };

export const initialAdminLoginState: AdminLoginState = { error: null };

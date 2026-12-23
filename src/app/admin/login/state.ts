export type AdminLoginError = "required" | "invalid" | "not_admin";

export type AdminLoginState = { error: AdminLoginError | null };

export const initialAdminLoginState: AdminLoginState = { error: null };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{4,39}$/;

export function getSafeMailtoHref(email: string): string | null {
  const trimmed = email.trim();
  if (!EMAIL_PATTERN.test(trimmed) || trimmed.length > 320) {
    return null;
  }

  return `mailto:${trimmed}`;
}

export function getSafeTelHref(phone: string): string | null {
  const trimmed = phone.trim();
  if (!PHONE_PATTERN.test(trimmed)) {
    return null;
  }

  const digits = trimmed.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}

export function getSafeHttpsHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") {
      return null;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

export function getSafeSupabaseDocumentHref(url: string): string | null {
  const safeUrl = getSafeHttpsHref(url);
  if (!safeUrl) {
    return null;
  }

  const parsed = new URL(safeUrl);
  if (!parsed.hostname.endsWith(".supabase.co")) {
    return null;
  }

  if (!parsed.pathname.includes("/internship-documents/")) {
    return null;
  }

  return safeUrl;
}

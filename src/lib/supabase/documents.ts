import "server-only";

export const INTERNSHIP_DOCUMENTS_BUCKET = "internship-documents";
const SIGNED_URL_TTL_SECONDS = 10 * 60;

export function extractInternshipDocumentPath(
  storedValue: string | null | undefined,
): string | null {
  if (!storedValue) {
    return null;
  }

  const trimmed = storedValue.trim();
  if (trimmed.startsWith("applications/")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const markers = [
      `/storage/v1/object/public/${INTERNSHIP_DOCUMENTS_BUCKET}/`,
      `/storage/v1/object/sign/${INTERNSHIP_DOCUMENTS_BUCKET}/`,
      `/storage/v1/object/authenticated/${INTERNSHIP_DOCUMENTS_BUCKET}/`,
    ];

    for (const marker of markers) {
      const markerIndex = parsed.pathname.indexOf(marker);
      if (markerIndex >= 0) {
        return decodeURIComponent(
          parsed.pathname.slice(markerIndex + marker.length),
        );
      }
    }
  } catch {
    return null;
  }

  return null;
}

export async function createInternshipDocumentSignedUrl(
  createSignedUrl: (
    path: string,
    expiresIn: number,
  ) => Promise<{ data: { signedUrl: string } | null; error: unknown }>,
  storedValue: string | null | undefined,
): Promise<string | null> {
  const objectPath = extractInternshipDocumentPath(storedValue);
  if (!objectPath || !objectPath.startsWith("applications/")) {
    return null;
  }

  const { data, error } = await createSignedUrl(
    objectPath,
    SIGNED_URL_TTL_SECONDS,
  );

  if (error || !data?.signedUrl) {
    return null;
  }

  return data.signedUrl;
}

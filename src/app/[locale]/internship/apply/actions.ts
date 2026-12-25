"use server";

import { z } from "zod";
import { getClientIp } from "@/lib/security/client-ip";
import {
  detectDocumentExtension,
  mimeTypeForExtension,
} from "@/lib/security/file-signature";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { sanitizePlainText } from "@/lib/security/sanitize";
import { INTERNSHIP_DOCUMENTS_BUCKET } from "@/lib/supabase/documents";
import {
  createSupabaseWriteClient,
  hasSupabaseWriteConfig,
} from "@/lib/supabase/server";
import type {
  FieldErrorCode,
  InternshipField,
  InternshipFormState,
} from "./form-types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{4,39}$/;
const PREFERENCES = ["full-time", "part-time", "flexible"] as const;
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const INTERNSHIP_WINDOW_MS = 60 * 60 * 1000;
const INTERNSHIP_MAX_ATTEMPTS = 3;

const ALLOWED_FILE_TYPES: Record<string, "pdf" | "doc" | "docx"> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
};

const internshipSchema = z.object({
  fullName: z.string().min(1).max(200),
  email: z.string().email().max(320),
  phone: z.string().min(5).max(40),
  cityState: z.string().max(200),
  college: z.string().min(1).max(300),
  courseYear: z.string().min(1).max(200),
  availabilityPeriod: z.string().min(1).max(200),
  availabilityPreference: z.enum(PREFERENCES),
  coverLetter: z.string().max(5000),
});

function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function readFile(formData: FormData, name: string): File | null {
  const value = formData.get(name);
  if (value && typeof value === "object" && "arrayBuffer" in value) {
    const file = value as File;
    return file.size > 0 ? file : null;
  }
  return null;
}

async function validateFile(
  file: File | null,
  isRequired: boolean,
): Promise<{ error: FieldErrorCode | null; bytes: Uint8Array | null; extension: "pdf" | "doc" | "docx" | null }> {
  if (!file) {
    return {
      error: isRequired ? "required" : null,
      bytes: null,
      extension: null,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { error: "fileTooLarge", bytes: null, extension: null };
  }

  const claimedExtension = ALLOWED_FILE_TYPES[file.type];
  if (!claimedExtension) {
    return { error: "fileTypeInvalid", bytes: null, extension: null };
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const detectedExtension = detectDocumentExtension(bytes);
  if (!detectedExtension || detectedExtension !== claimedExtension) {
    return { error: "fileTypeInvalid", bytes: null, extension: null };
  }

  return { error: null, bytes, extension: detectedExtension };
}

async function uploadDocument(
  client: ReturnType<typeof createSupabaseWriteClient>,
  bytes: Uint8Array,
  extension: "pdf" | "doc" | "docx",
  fileName: string,
): Promise<string> {
  const objectPath = `applications/${fileName}.${extension}`;
  const { error } = await client.storage
    .from(INTERNSHIP_DOCUMENTS_BUCKET)
    .upload(objectPath, bytes, {
      contentType: mimeTypeForExtension(extension),
      upsert: false,
    });

  if (error) {
    throw error;
  }

  return objectPath;
}

export async function submitInternshipApplication(
  _prevState: InternshipFormState,
  formData: FormData,
): Promise<InternshipFormState> {
  if (sanitizePlainText(readText(formData, "website"))) {
    return { status: "success" };
  }

  const values = {
    fullName: sanitizePlainText(readText(formData, "fullName")),
    email: sanitizePlainText(readText(formData, "email")),
    phone: sanitizePlainText(readText(formData, "phone")),
    cityState: sanitizePlainText(readText(formData, "cityState")),
    college: sanitizePlainText(readText(formData, "college")),
    courseYear: sanitizePlainText(readText(formData, "courseYear")),
    availabilityPeriod: sanitizePlainText(readText(formData, "availabilityPeriod")),
    availabilityPreference: sanitizePlainText(
      readText(formData, "availabilityPreference"),
    ),
    coverLetter: sanitizePlainText(readText(formData, "coverLetter"), {
      allowNewlines: true,
    }),
  };

  const cvFile = readFile(formData, "cvFile");
  const writingSampleFile = readFile(formData, "writingSampleFile");

  const fieldErrors: Partial<Record<InternshipField, FieldErrorCode>> = {};

  const requireField = (field: InternshipField, value: string, max: number) => {
    if (!value) {
      fieldErrors[field] = "required";
    } else if (value.length > max) {
      fieldErrors[field] = "tooLong";
    }
  };

  requireField("fullName", values.fullName, 200);
  requireField("college", values.college, 300);
  requireField("courseYear", values.courseYear, 200);
  requireField("availabilityPeriod", values.availabilityPeriod, 200);

  if (values.coverLetter.length > 5000) {
    fieldErrors.coverLetter = "tooLong";
  }

  if (!values.email) {
    fieldErrors.email = "required";
  } else if (values.email.length > 320) {
    fieldErrors.email = "tooLong";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    fieldErrors.email = "invalidEmail";
  }

  if (!values.phone) {
    fieldErrors.phone = "required";
  } else if (!PHONE_PATTERN.test(values.phone)) {
    fieldErrors.phone = "invalidPhone";
  }

  if (values.cityState.length > 200) {
    fieldErrors.cityState = "tooLong";
  }

  if (
    !PREFERENCES.includes(
      values.availabilityPreference as (typeof PREFERENCES)[number],
    )
  ) {
    fieldErrors.availabilityPreference = values.availabilityPreference
      ? "invalidChoice"
      : "required";
  }

  const cvValidation = await validateFile(cvFile, false);
  if (cvValidation.error) fieldErrors.cvFile = cvValidation.error;

  const writingSampleValidation = await validateFile(writingSampleFile, false);
  if (writingSampleValidation.error) {
    fieldErrors.writingSampleFile = writingSampleValidation.error;
  }

  const parsed = internshipSchema.safeParse(values);

  if (Object.keys(fieldErrors).length > 0 || !parsed.success) {
    return { status: "error", fieldErrors };
  }

  const clientIp = await getClientIp();
  if (
    !consumeRateLimit(
      `internship:${clientIp}`,
      INTERNSHIP_MAX_ATTEMPTS,
      INTERNSHIP_WINDOW_MS,
    )
  ) {
    return { status: "error", fieldErrors: {}, formError: "rateLimited" };
  }

  if (!hasSupabaseWriteConfig()) {
    console.error("Internship application write credentials are not configured.");
    return { status: "error", fieldErrors: {}, formError: "server" };
  }

  try {
    const supabase = createSupabaseWriteClient();
    const fileId = crypto.randomUUID();

    const cvUrl =
      cvValidation.bytes && cvValidation.extension
        ? await uploadDocument(
            supabase,
            cvValidation.bytes,
            cvValidation.extension,
            `${fileId}-cv`,
          )
        : null;
    const writingSampleUrl =
      writingSampleValidation.bytes && writingSampleValidation.extension
        ? await uploadDocument(
            supabase,
            writingSampleValidation.bytes,
            writingSampleValidation.extension,
            `${fileId}-writing`,
          )
        : null;

    const { error } = await supabase.from("internship_applications").insert({
      full_name: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      city_state: parsed.data.cityState || null,
      college: parsed.data.college,
      course_year: parsed.data.courseYear,
      availability_period: parsed.data.availabilityPeriod,
      availability_preference: parsed.data.availabilityPreference,
      cover_letter: parsed.data.coverLetter || null,
      cv_url: cvUrl,
      writing_sample_url: writingSampleUrl,
    });

    if (error) {
      console.error("Internship application insert failed:", error.code);
      return { status: "error", fieldErrors: {}, formError: "server" };
    }
  } catch {
    console.error("Internship application submission could not reach Supabase.");
    return { status: "error", fieldErrors: {}, formError: "server" };
  }

  return { status: "success" };
}

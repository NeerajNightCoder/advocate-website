"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  FieldErrorCode,
  InternshipField,
  InternshipFormState,
} from "./form-types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{4,39}$/;
const PREFERENCES = ["full-time", "part-time", "flexible"] as const;
const STORAGE_BUCKET = "internship-documents";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_FILE_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
};

function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function readFile(formData: FormData, name: string): File | null {
  const value = formData.get(name);
  if (value && typeof value === "object" && "arrayBuffer" in value) {
    const file = value as File;
    return file.size > 0 ? file : null;
  }
  return null;
}

function validateFile(
  file: File | null,
  isRequired: boolean,
): FieldErrorCode | null {
  if (!file) return isRequired ? "required" : null;
  if (file.size > MAX_FILE_SIZE) return "fileTooLarge";
  if (!ALLOWED_FILE_TYPES[file.type]) return "fileTypeInvalid";
  return null;
}

function slugifyName(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  return slug || "applicant";
}

async function uploadDocument(
  client: ReturnType<typeof createSupabaseServerClient>,
  file: File,
  fileName: string,
): Promise<string> {
  const extension = ALLOWED_FILE_TYPES[file.type];
  const objectPath = `applications/${fileName}.${extension}`;
  const { error } = await client.storage
    .from(STORAGE_BUCKET)
    .upload(objectPath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    throw error;
  }

  return client.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath).data
    .publicUrl;
}

export async function submitInternshipApplication(
  _prevState: InternshipFormState,
  formData: FormData,
): Promise<InternshipFormState> {
  if (readText(formData, "website")) {
    return { status: "success" };
  }

  const values = {
    fullName: readText(formData, "fullName"),
    email: readText(formData, "email"),
    phone: readText(formData, "phone"),
    cityState: readText(formData, "cityState"),
    college: readText(formData, "college"),
    courseYear: readText(formData, "courseYear"),
    availabilityPeriod: readText(formData, "availabilityPeriod"),
    availabilityPreference: readText(formData, "availabilityPreference"),
    coverLetter: readText(formData, "coverLetter"),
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

  const cvError = validateFile(cvFile, false);
  if (cvError) fieldErrors.cvFile = cvError;

  const writingSampleError = validateFile(writingSampleFile, true);
  if (writingSampleError) {
    fieldErrors.writingSampleFile = writingSampleError;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors };
  }

  try {
    const supabase = createSupabaseServerClient();
    const nameSlug = slugifyName(values.fullName);
    const fileHash = crypto.randomUUID().replaceAll("-", "").slice(0, 12);

    const cvUrl = cvFile
      ? await uploadDocument(
          supabase,
          cvFile,
          `${nameSlug}-cv-${fileHash}`,
        )
      : null;
    const writingSampleUrl = await uploadDocument(
      supabase,
      writingSampleFile as File,
      `${nameSlug}-writing-${fileHash}`,
    );

    const { error } = await supabase.from("internship_applications").insert({
      full_name: values.fullName,
      email: values.email,
      phone: values.phone,
      city_state: values.cityState || null,
      college: values.college,
      course_year: values.courseYear,
      availability_period: values.availabilityPeriod,
      availability_preference: values.availabilityPreference,
      cover_letter: values.coverLetter || null,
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

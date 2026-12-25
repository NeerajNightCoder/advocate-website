"use server";

import { z } from "zod";
import { getClientIp } from "@/lib/security/client-ip";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { sanitizePlainText } from "@/lib/security/sanitize";
import {
  createSupabaseWriteClient,
  hasSupabaseWriteConfig,
} from "@/lib/supabase/server";
import type {
  ContactField,
  ContactFieldErrorCode,
  ContactFormState,
} from "./form-types";

const CONTACT_WINDOW_MS = 60 * 60 * 1000;
const CONTACT_MAX_ATTEMPTS = 5;
const CONTACT_PATTERN = /^[+\d][\d\s()-]{4,79}$/;

const contactSchema = z.object({
  fullName: z.string().min(1).max(200),
  contactDetail: z.string().min(1).max(80),
  query: z.string().min(1).max(5000),
});

function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function countDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

export async function submitContactInquiry(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (sanitizePlainText(readText(formData, "website"))) {
    return { status: "success" };
  }

  const values = {
    fullName: sanitizePlainText(readText(formData, "fullName")),
    contactDetail: sanitizePlainText(readText(formData, "contactDetail")),
    query: sanitizePlainText(readText(formData, "query"), { allowNewlines: true }),
  };

  const fieldErrors: Partial<Record<ContactField, ContactFieldErrorCode>> = {};
  const parsed = contactSchema.safeParse(values);

  if (!values.fullName) {
    fieldErrors.fullName = "required";
  } else if (values.fullName.length > 200) {
    fieldErrors.fullName = "tooLong";
  }

  if (!values.contactDetail) {
    fieldErrors.contactDetail = "required";
  } else if (values.contactDetail.length > 80) {
    fieldErrors.contactDetail = "tooLong";
  } else if (
    !CONTACT_PATTERN.test(values.contactDetail) ||
    countDigits(values.contactDetail) < 8
  ) {
    fieldErrors.contactDetail = "invalidContact";
  }

  if (!values.query) {
    fieldErrors.query = "required";
  } else if (values.query.length > 5000) {
    fieldErrors.query = "tooLong";
  }

  if (Object.keys(fieldErrors).length > 0 || !parsed.success) {
    return { status: "error", fieldErrors, values };
  }

  const clientIp = await getClientIp();
  if (
    !consumeRateLimit(`contact:${clientIp}`, CONTACT_MAX_ATTEMPTS, CONTACT_WINDOW_MS)
  ) {
    return {
      status: "error",
      fieldErrors: {},
      formError: "rateLimited",
      values,
    };
  }

  if (!hasSupabaseWriteConfig()) {
    console.error("Contact inquiry write credentials are not configured.");
    return { status: "error", fieldErrors: {}, formError: "server", values };
  }

  try {
    const supabase = createSupabaseWriteClient();
    const { error } = await supabase.from("contact_inquiries").insert({
      full_name: parsed.data.fullName,
      contact_detail: parsed.data.contactDetail,
      query: parsed.data.query,
    });

    if (error) {
      console.error("Contact inquiry insert failed:", error.code);
      return { status: "error", fieldErrors: {}, formError: "server", values };
    }
  } catch {
    console.error("Contact inquiry submission could not reach Supabase.");
    return { status: "error", fieldErrors: {}, formError: "server", values };
  }

  return { status: "success" };
}

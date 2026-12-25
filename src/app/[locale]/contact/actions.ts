"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  ContactField,
  ContactFieldErrorCode,
  ContactFormState,
} from "./form-types";

const CONTACT_PATTERN = /^[+\d][\d\s()-]{4,79}$/;

function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function countDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

export async function submitContactInquiry(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (readText(formData, "website")) {
    return { status: "success" };
  }

  const values = {
    fullName: readText(formData, "fullName"),
    contactDetail: readText(formData, "contactDetail"),
    query: readText(formData, "query"),
  };

  const fieldErrors: Partial<Record<ContactField, ContactFieldErrorCode>> = {};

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

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("contact_inquiries").insert({
      full_name: values.fullName,
      contact_detail: values.contactDetail,
      query: values.query,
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

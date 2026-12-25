export type InternshipField =
  | "fullName"
  | "email"
  | "phone"
  | "cityState"
  | "college"
  | "courseYear"
  | "availabilityPeriod"
  | "availabilityPreference"
  | "coverLetter"
  | "cvFile"
  | "writingSampleFile";

export type FieldErrorCode =
  | "required"
  | "invalidEmail"
  | "invalidPhone"
  | "tooLong"
  | "invalidChoice"
  | "fileTypeInvalid"
  | "fileTooLarge";

export type InternshipFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      fieldErrors: Partial<Record<InternshipField, FieldErrorCode>>;
      formError?: "server" | "rateLimited";
    };

export const initialInternshipFormState: InternshipFormState = {
  status: "idle",
};

export type ContactField = "fullName" | "contactDetail" | "query";

export type ContactFieldErrorCode =
  | "required"
  | "invalidContact"
  | "tooLong";

export type ContactFormValues = {
  fullName: string;
  contactDetail: string;
  query: string;
};

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      fieldErrors: Partial<Record<ContactField, ContactFieldErrorCode>>;
      formError?: "server" | "rateLimited";
      values: ContactFormValues;
    };

export const initialContactFormState: ContactFormState = {
  status: "idle",
};

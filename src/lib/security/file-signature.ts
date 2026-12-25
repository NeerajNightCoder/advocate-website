export type DocumentExtension = "pdf" | "doc" | "docx";

const PDF_SIGNATURE = [0x25, 0x50, 0x44, 0x46];
const DOC_SIGNATURE = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
const ZIP_SIGNATURE = [0x50, 0x4b, 0x03, 0x04];

function startsWithSignature(bytes: Uint8Array, signature: number[]): boolean {
  if (bytes.length < signature.length) {
    return false;
  }

  return signature.every((value, index) => bytes[index] === value);
}

function isDocxArchive(bytes: Uint8Array): boolean {
  const sampleLength = Math.min(bytes.length, 8192);
  const sample = new TextDecoder("latin1").decode(bytes.subarray(0, sampleLength));
  return sample.includes("[Content_Types].xml") || sample.includes("word/");
}

export function detectDocumentExtension(
  bytes: Uint8Array,
): DocumentExtension | null {
  if (startsWithSignature(bytes, PDF_SIGNATURE)) {
    return "pdf";
  }

  if (startsWithSignature(bytes, DOC_SIGNATURE)) {
    return "doc";
  }

  if (startsWithSignature(bytes, ZIP_SIGNATURE) && isDocxArchive(bytes)) {
    return "docx";
  }

  return null;
}

export function mimeTypeForExtension(extension: DocumentExtension): string {
  if (extension === "pdf") {
    return "application/pdf";
  }

  if (extension === "doc") {
    return "application/msword";
  }

  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}

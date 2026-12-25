const CONTROL_CHARS_EXCEPT_WHITESPACE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizePlainText(
  value: string,
  options?: { allowNewlines?: boolean },
): string {
  const withoutControls = value.replace(CONTROL_CHARS_EXCEPT_WHITESPACE, "");
  if (options?.allowNewlines) {
    return withoutControls.replace(/\r\n/g, "\n").trim();
  }

  return withoutControls.replace(/[\r\n\t]+/g, " ").trim();
}

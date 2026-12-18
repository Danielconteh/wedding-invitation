export function passcodeFromPayload(payload: unknown): string {
  const value = String(payload ?? "").trim();
  try {
    const parsed: unknown = JSON.parse(value);
    return typeof parsed === "object" && parsed !== null && "passcode" in parsed ? String((parsed as { passcode: unknown }).passcode) : "";
  } catch { return value; }
}

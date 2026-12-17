import "server-only";

export function supportEmail(): string {
  return process.env.SUPPORT_EMAIL ?? "";
}

export type AuthMode = "signup" | "signin";

export interface AuthErrors {
  email?: string;
  password?: string;
  form?: string;
}

export const authMessages = {
  invalidEmail: "Escribe un correo válido, por ejemplo nombre@correo.com.",
  shortPassword: "Esta contraseña es muy corta. Usa una más larga.",
  wrongCredentials: "El correo o la contraseña no coinciden. Revisa los datos e intenta de nuevo.",
  generic: "Algo salió mal. Intenta de nuevo.",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return emailPattern.test(value.trim());
}

export function clerkErrorCodes(error: unknown): string[] {
  if (typeof error !== "object" || error === null) return [];
  const nested = (error as { errors?: { code?: unknown }[] }).errors;
  if (Array.isArray(nested)) {
    return nested.map((item) => item.code).filter((code): code is string => typeof code === "string");
  }
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? [code] : [];
}

export function authErrorsFor(mode: AuthMode, codes: string[]): AuthErrors {
  if (mode === "signin") {
    const credentialCodes = ["form_password_incorrect", "form_identifier_not_found", "form_param_format_invalid"];
    return codes.some((code) => credentialCodes.includes(code))
      ? { form: authMessages.wrongCredentials }
      : { form: authMessages.generic };
  }
  if (codes.includes("form_password_length_too_short")) return { password: authMessages.shortPassword };
  if (codes.some((code) => code === "form_param_format_invalid" || code === "form_identifier_invalid")) {
    return { email: authMessages.invalidEmail };
  }
  return { form: authMessages.generic };
}

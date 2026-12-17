import type { VerificationKind } from "@/interfaces/discovery";

const maxDocumentBytes = 10 * 1024 * 1024;

export function documentFileError(file: File): string | null {
  const allowedType = file.type.startsWith("image/") || file.type === "application/pdf";
  if (allowedType && file.size <= maxDocumentBytes) return null;
  return `«${file.name}» no se puede usar. Sube una foto o un PDF de hasta 10 MB.`;
}

export function fileSizeLabel(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

export function documentTypeLabel(type: VerificationKind): string {
  return type === "VACCINATION_CARD" ? "Carné de vacunas" : "Pedigrí";
}

export function attemptsLabel(attemptsLeft: number): string {
  return attemptsLeft === 1 ? "Te queda 1 intento." : `Te quedan ${attemptsLeft} intentos.`;
}

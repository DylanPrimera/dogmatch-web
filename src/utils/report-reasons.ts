import type { ReportReason } from "@/interfaces/moderation";

export const reportReasons: { value: ReportReason; label: string }[] = [
  { value: "FAKE_PROFILE_OR_PHOTOS", label: "Perfil o fotos falsas" },
  { value: "FAKE_BREED_OR_DOCUMENTS", label: "Raza o documentos falsos" },
  { value: "PUPPY_SALE_OR_PAYMENT", label: "Venta de cachorros o cobro" },
  { value: "HARASSMENT_OR_OFFENSIVE_MESSAGES", label: "Acoso o mensajes ofensivos" },
  { value: "ANIMAL_ABUSE", label: "Maltrato animal" },
  { value: "OTHER", label: "Otro" },
];

export function reportReasonLabel(reason: ReportReason): string {
  return reportReasons.find((item) => item.value === reason)?.label ?? reason;
}

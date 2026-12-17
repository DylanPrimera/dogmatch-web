export function nationalNumber(value: string | null): string {
  return value ? value.replace(/^\+57/, "") : "";
}

export function formatWhatsapp(value: string): string {
  const national = nationalNumber(value);
  return `+57 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`;
}

export function whatsappLink(value: string): string {
  return `https://wa.me/${value.replace(/\D/g, "")}`;
}

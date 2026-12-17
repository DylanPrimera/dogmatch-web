export function megabytesLabel(bytes: number): string {
  const megabytes = bytes / (1024 * 1024);
  const formatter = new Intl.NumberFormat("es-CO", { maximumFractionDigits: megabytes >= 10 ? 0 : 1 });
  return `${formatter.format(megabytes)} MB`;
}

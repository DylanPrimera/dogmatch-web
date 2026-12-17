import { todayInBogota } from "./dog-dates";

const shortMonths = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const longMonths = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const clockParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Bogota",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function bogotaDay(iso: string): [number, number, number] {
  const [year, month, day] = todayInBogota(new Date(iso)).split("-").map(Number);
  return [year, month, day];
}

export function dayMonth(iso: string): string {
  const [, month, day] = bogotaDay(iso);
  return `${day} ${shortMonths[month - 1]}`;
}

export function dayMonthYear(iso: string): string {
  const [year] = bogotaDay(iso);
  return `${dayMonth(iso)} ${year}`;
}

export function dateOnlyShort(dateOnly: string): string {
  const [year, month, day] = dateOnly.split("-").map(Number);
  return `${day} ${shortMonths[month - 1]} ${year}`;
}

export function longDate(dateOnly: string): string {
  const [year, month, day] = dateOnly.split("-").map(Number);
  return `${day} de ${longMonths[month - 1]} de ${year}`;
}

export function adminClock(iso: string): string {
  const parts = clockParts.formatToParts(new Date(iso));
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const period = value("dayPeriod").toUpperCase() === "PM" ? "p. m." : "a. m.";
  return `${value("hour")}:${value("minute")} ${period}`;
}

export function adminDateTime(iso: string): string {
  return `${dayMonthYear(iso)}, ${adminClock(iso)}`;
}

export function waitingLabel(hours: number): string {
  return `Hace ${hours} h`;
}

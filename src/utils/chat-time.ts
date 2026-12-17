import { clockTime, daysAgo, shortDate } from "./match-time";

export function messageTime(iso: string): string {
  return clockTime(iso);
}

export function messageDayLabel(iso: string, now: Date = new Date()): string {
  const difference = daysAgo(iso, now);
  if (difference <= 0) return "Hoy";
  if (difference === 1) return "Ayer";
  return shortDate(iso);
}

export function bogotaDay(iso: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date(iso));
}

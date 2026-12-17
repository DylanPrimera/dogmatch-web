import { todayInBogota } from "./dog-dates";

const weekdays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const timeFormatter = new Intl.DateTimeFormat("es-CO", {
  timeZone: "America/Bogota",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function dayNumber(isoDate: string): number {
  return Date.parse(`${isoDate}T00:00:00.000Z`) / 86_400_000;
}

export function clockTime(iso: string): string {
  return timeFormatter.format(new Date(iso));
}

export function daysAgo(iso: string, now: Date): number {
  return dayNumber(todayInBogota(now)) - dayNumber(todayInBogota(new Date(iso)));
}

export function shortDate(iso: string): string {
  const date = new Date(`${todayInBogota(new Date(iso))}T00:00:00.000Z`);
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]}`;
}

export function matchTimeLabel(iso: string, now: Date = new Date()): string {
  const difference = daysAgo(iso, now);
  if (difference <= 0) return clockTime(iso);
  if (difference === 1) return "Ayer";
  if (difference < 7) return weekdays[new Date(`${todayInBogota(new Date(iso))}T00:00:00.000Z`).getUTCDay()];
  return shortDate(iso);
}

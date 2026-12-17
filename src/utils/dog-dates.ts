const bogotaFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Bogota",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const longDateFormatter = new Intl.DateTimeFormat("es-CO", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function todayInBogota(now: Date = new Date()): string {
  return bogotaFormatter.format(now);
}

export function monthsBetween(birthDate: string, today: string): number {
  const [birthYear, birthMonth, birthDay] = birthDate.split("-").map(Number);
  const [year, month, day] = today.split("-").map(Number);
  const months = (year - birthYear) * 12 + (month - birthMonth);
  return day < birthDay ? months - 1 : months;
}

export function isYoungerThanTwelveMonths(birthDate: string, today: string = todayInBogota()): boolean {
  return monthsBetween(birthDate, today) < 12;
}

export function longDate(isoDate: string): string {
  return longDateFormatter.format(new Date(`${isoDate}T00:00:00.000Z`));
}

export function sexLabel(sex: "MALE" | "FEMALE"): string {
  return sex === "FEMALE" ? "Hembra" : "Macho";
}

export function ageSentence(ageLabel: string): string {
  return `Tiene ${ageLabel.charAt(0).toLowerCase()}${ageLabel.slice(1)}`;
}

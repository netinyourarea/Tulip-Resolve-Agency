export function addBusinessDays(start: Date, days: number): Date {
  const date = new Date(start);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) added += 1;
  }
  return date;
}

export function addCalendarDays(start: Date, days: number): Date {
  return new Date(start.getTime() + days * 86_400_000);
}

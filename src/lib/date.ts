import { differenceInCalendarDays } from 'date-fns';

export function getDurationDays(startISO: string, endISO: string) {
  const s = new Date(startISO);
  const e = new Date(endISO);
  return Math.max(0, differenceInCalendarDays(e, s)) + 1;
}

export function datesOverlap(
  aStart: Date,
  aEnd: Date,
  bStart: Date,
  bEnd: Date
) {
  return aStart <= bEnd && bStart <= aEnd;
}

export function toISODate(d: Date) {
  return d.toISOString().slice(0, 10);
}

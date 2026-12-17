/**
 * Mrs Abidemi Bamidele's 50th birthday begins at midnight on DECEMBER 18, 2026 in Lagos.
 * Lagos is UTC+1 year-round, so the offset can be fixed here.
 */
export const BIRTHDAY_TIME_ZONE = "Africa/Lagos";
export const BIRTHDAY = new Date("2026-12-18T00:00:00+01:00");

const BIRTHDAY_DATE_KEY = "2026-12-18";

const LAGOS_DATE_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: BIRTHDAY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export type CountdownParts = {
  /** Milliseconds remaining, clamped at zero once the day arrives. */
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
};

export type BirthdayState = "before" | "today" | "after";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function getCountdown(
  now: Date = new Date(),
  target: Date = BIRTHDAY,
): CountdownParts {
  const total = Math.max(0, target.getTime() - now.getTime());

  return {
    total,
    days: Math.floor(total / DAY),
    hours: Math.floor((total % DAY) / HOUR),
    minutes: Math.floor((total % HOUR) / MINUTE),
    seconds: Math.floor((total % MINUTE) / SECOND),
    isComplete: total === 0,
  };
}

/** Which calendar day it is in Lagos, relative to Mrs Abidemi Bamidele's birthday. */
export function getBirthdayState(now: Date = new Date()): BirthdayState {
  const dateKey = LAGOS_DATE_FORMATTER.format(now);

  if (dateKey < BIRTHDAY_DATE_KEY) return "before";
  if (dateKey === BIRTHDAY_DATE_KEY) return "today";
  return "after";
}

export function pad(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

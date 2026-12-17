import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "Mrs Abidemi Bamidele_inbox_gate";

export function getCelebrantCookieName() {
  return COOKIE_NAME;
}

function getPassword() {
  const password = process.env.CELEBRANT_INBOX_PASSWORD;
  if (!password) {
    throw new Error("Missing CELEBRANT_INBOX_PASSWORD. Add it to .env.local.");
  }
  return password;
}

function expectedToken(password: string) {
  return createHmac("sha256", password).update("Mrs Abidemi Bamidele-50th-inbox").digest("hex");
}

export function isCelebrantPasswordValid(input: string) {
  const password = getPassword();
  const a = Buffer.from(expectedToken(input));
  const b = Buffer.from(expectedToken(password));
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function getCelebrantCookieValue() {
  return expectedToken(getPassword());
}

export function isCelebrantCookieValid(value: string | undefined) {
  if (!value) return false;
  const expected = getCelebrantCookieValue();
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

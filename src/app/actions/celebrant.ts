"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  getCelebrantCookieName,
  getCelebrantCookieValue,
  isCelebrantPasswordValid,
} from "@/lib/celebrant-gate";

export type GateActionState = {
  status: "idle" | "error";
  message?: string;
};

export async function unlockCelebrantInbox(
  _prevState: GateActionState,
  formData: FormData,
): Promise<GateActionState> {
  const password = formData.get("password");
  const value = typeof password === "string" ? password : "";

  try {
    if (!isCelebrantPasswordValid(value)) {
      return { status: "error", message: "That password didn’t match. Try again." };
    }

    const cookieStore = await cookies();
    cookieStore.set(getCelebrantCookieName(), getCelebrantCookieValue(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("CELEBRANT_INBOX_PASSWORD")) {
      return {
        status: "error",
        message: "Inbox password is not configured on the server yet.",
      };
    }
    return { status: "error", message: "Could not unlock the inbox. Please try again." };
  }

  redirect("/celebrant");
}

export async function lockCelebrantInbox() {
  const cookieStore = await cookies();
  cookieStore.delete(getCelebrantCookieName());
  redirect("/celebrant");
}

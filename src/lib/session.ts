import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./constants";

export async function startSession(token: string, maxAge: number) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Returns the token without judging it. The API verifies it on every request. */
export async function getToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

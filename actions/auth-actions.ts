"use server";

import { cookies } from "next/headers";
import { verifyFirebaseIdToken } from "@/lib/firebase-token";
import {
  TEACHER_COOKIE,
  TEACHER_SESSION_SECONDS,
  createTeacherToken,
  safeEqual,
  teacherPassword,
} from "@/lib/teacher-token";

type SessionResult = { ok: true } | { ok: false; error: string };

export const startTeacherSession = async (
  idToken: string,
  password: string,
): Promise<SessionResult> => {
  const expected = teacherPassword();
  if (!expected) return { ok: false, error: "Teacher access is not configured" };

  let uid: string;
  try {
    uid = (await verifyFirebaseIdToken(idToken)).uid;
  } catch {
    return { ok: false, error: "Please sign in again" };
  }

  if (typeof password !== "string" || !safeEqual(password, expected)) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { ok: false, error: "Incorrect Password" };
  }

  (await cookies()).set(TEACHER_COOKIE, createTeacherToken(uid), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TEACHER_SESSION_SECONDS,
  });
  return { ok: true };
};

export const endTeacherSession = async () => {
  (await cookies()).delete(TEACHER_COOKIE);
};

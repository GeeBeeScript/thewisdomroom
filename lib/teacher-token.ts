import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const TEACHER_COOKIE = "teacher_session";
export const TEACHER_SESSION_SECONDS = 60 * 60 * 24 * 7;

export const teacherPassword = () => process.env.TEACHER_ACCESS_PASSWORD || null;

const sessionSecret = () => {
  const password = teacherPassword();
  if (!password) throw new Error("Teacher access is not configured");
  const base = process.env.TEACHER_SESSION_SECRET ?? process.env.FIREBASE_PRIVATE_KEY ?? "";
  return createHash("sha256")
    .update(`teacher-session:${base}:${password}`)
    .digest("hex");
};

const sign = (payload: string) =>
  createHmac("sha256", sessionSecret()).update(payload).digest("base64url");

export const safeEqual = (a: string, b: string) => {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right) && a.length === b.length;
};

export const createTeacherToken = (uid: string, now = Date.now()) => {
  const payload = `${uid}.${now + TEACHER_SESSION_SECONDS * 1000}`;
  return `${payload}.${sign(payload)}`;
};

export const readTeacherToken = (token: string, now = Date.now()) => {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [uid, expires, signature] = parts;
  if (!uid || !/^\d+$/.test(expires)) return null;
  let expected: string;
  try {
    expected = sign(`${uid}.${expires}`);
  } catch {
    return null;
  }
  if (!safeEqual(signature, expected)) return null;
  if (Number(expires) <= now) return null;
  return uid;
};

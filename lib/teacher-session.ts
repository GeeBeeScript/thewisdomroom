import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { paths } from "@/app/paths";
import { verifyFirebaseIdToken } from "./firebase-token";
import { TEACHER_COOKIE, readTeacherToken } from "./teacher-token";

export const getTeacherUid = async () => {
  const token = (await cookies()).get(TEACHER_COOKIE)?.value;
  return token ? readTeacherToken(token) : null;
};

export const requireTeacher = async () => {
  const uid = await getTeacherUid();
  if (!uid) throw new Error("Not authorised");
  return uid;
};

export const guardTeacherPage = async () => {
  if (await getTeacherUid()) return;
  const locale = await getLocale();
  redirect(`/${locale}${paths.teacher.teacherSecurePage()}`);
};

export const requireUser = async (idToken: string) => {
  try {
    return await verifyFirebaseIdToken(idToken);
  } catch {
    throw new Error("Not authorised");
  }
};

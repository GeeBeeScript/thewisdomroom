import { guardTeacherPage } from "@/lib/teacher-session";

const TeacherGuardLayout = async ({ children }: { children: React.ReactNode }) => {
  await guardTeacherPage();
  return children;
};

export default TeacherGuardLayout;

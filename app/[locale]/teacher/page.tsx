import { guardTeacherPage } from "@/lib/teacher-session";
import TeacherDashboard from "./[components]/TeacherDashboard";

const TeacherPage = async () => {
  await guardTeacherPage();
  return <TeacherDashboard />;
};

export default TeacherPage;

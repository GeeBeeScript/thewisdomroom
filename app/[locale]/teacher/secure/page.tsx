import { redirect } from "next/navigation"
import { getLocale } from "next-intl/server"

import TeacherNavigation from "@/components/TeacherNavigation"
import FormComponent from "./[components]/FormComponent"
import { getTeacherUid } from "@/lib/teacher-session"
import { paths } from "@/app/paths"


const TeacherLogin = async () => {
  if (await getTeacherUid()) {
    redirect(`/${await getLocale()}${paths.teacher.teacherPage()}`)
  }
  return (
    <main className="min-h-screen w-full flex flex-col">
        <TeacherNavigation />
        <section className="flex-1 w-full flex justify-center items-center px-3">
            <FormComponent />
        </section>
    </main>
  )
}

export default TeacherLogin

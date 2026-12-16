"use client"

import TeacherNavigation from "@/components/TeacherNavigation"
import AddTeachingFirst from "./[components]/AddTeachingFirst"
import AddTeachingSecond from "./[components]/AddTeachingSecond"

import { useState, useEffect } from "react"
import { UserAuth } from "@/app/context/auth-context"
import MainFooter from "../../main/[components]/MainFooter"
import { paths } from "@/app/paths"
import { Check } from "lucide-react"
import { TeacherPageHeader } from "../[components]/TeacherUi"

const STEPS = ["Details", "Content"]

const NewTeaching = () => {
  const { verifyTeacherStatus } = UserAuth()

  const [firstPageEnded, setFirstPageEnded] = useState<boolean>(false)

  const pageSwitchHandler = (value: boolean) => {
    setFirstPageEnded(value)
  }

  useEffect(() => {
    verifyTeacherStatus()
  }, [])

  const currentStep = firstPageEnded ? 1 : 0

  return (
    <main className="min-h-screen flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
        <TeacherPageHeader
          backHref={paths.teacher.teacherPage()}
          eyebrow="New teaching"
          title="Add a New Teaching"
          description="Set the details first, then add the main content. Nothing is published until you confirm the submission."
        />
        <ol className="flex items-center gap-3" aria-label="Progress">
          {STEPS.map((label, index) => {
            const done = index < currentStep
            const active = index === currentStep
            return (
              <li key={label} className="flex items-center gap-3 flex-1 last:flex-none">
                <div className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
                  <span
                    className={`size-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                      done
                        ? "bg-green-600 text-white"
                        : active
                          ? "bg-primary text-primary-foreground"
                          : "bg-gray-200 text-[#777]"
                    }`}
                  >
                    {done ? <Check size={16} /> : index + 1}
                  </span>
                  <span className={`text-sm font-semibold ${active || done ? "text-[#222]" : "text-[#888]"}`}>
                    {label}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <span className={`h-0.5 flex-1 rounded-full ${done ? "bg-green-600" : "bg-gray-200"}`} />
                )}
              </li>
            )
          })}
        </ol>
        <AddTeachingFirst switchPage={pageSwitchHandler} firstPageEnded={firstPageEnded} />
        <AddTeachingSecond switchPage={pageSwitchHandler} firstPageEnded={firstPageEnded} />
      </div>
      <MainFooter />
    </main>
  )
}

export default NewTeaching

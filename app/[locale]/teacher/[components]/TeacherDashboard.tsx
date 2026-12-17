"use client";

import TeacherNavigation from "@/components/TeacherNavigation";
import PreviousTeachings from "./PreviousTeachings";
import TeacherGreeting from "./TeacherGreeting";
import TeacherQuestions from "./TeacherQuestions";
import MainFooter from "../../main/[components]/MainFooter";

const TeacherDashboard = () => {
  return (
    <main className="min-h-screen flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="flex-1 w-full max-w-290 mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8 sm:gap-10">
        <TeacherGreeting />
        <PreviousTeachings />
        <TeacherQuestions />
      </div>
      <MainFooter />
    </main>
  );
};

export default TeacherDashboard;

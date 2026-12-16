"use client";

import TeacherNavigation from "@/components/TeacherNavigation";
import PreviousTeachings from "./[components]/PreviousTeachings";
import TeacherGreeting from "./[components]/TeacherGreeting";
import TeacherQuestions from "./[components]/TeacherQuestions";
import { UserAuth } from "../../context/auth-context";
import { useEffect, useState } from "react";
import { AdminLoader } from "../main/[components]/LoadingComp";
import MainFooter from "../main/[components]/MainFooter";

const TeacherPage = () => {
  const { verifyTeacherStatus } = UserAuth();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);
    const adminStatus = verifyTeacherStatus();
    setIsAdmin(adminStatus);
    setIsLoading(false);
  }, []);

  if (isLoading || !isAdmin) {
    return <AdminLoader />;
  }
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

export default TeacherPage;

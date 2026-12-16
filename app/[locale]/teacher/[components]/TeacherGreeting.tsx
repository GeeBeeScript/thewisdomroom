"use client";

import { UserAuth } from "@/app/context/auth-context";
import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import { MessageCircleQuestion, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TeacherPageHeader } from "./TeacherUi";

const TeacherGreeting = () => {
  const { user, isLoading } = UserAuth();
  const router = useRouter();
  const [userIsAdmin, setUserIsAdmin] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = JSON.parse(
        localStorage.getItem("adminStatus") ?? "false"
      );
      setUserIsAdmin(stored);
    }
  }, []);

  useEffect(() => {
    if (!user && !userIsAdmin && !isLoading) {
      router.push(paths.teacher.teacherSecurePage());
    }
  }, [user, userIsAdmin, isLoading, router]);

  return (
    <TeacherPageHeader
      eyebrow="Teacher dashboard"
      title={
        <>
          <span>Hi</span>
          {user?.displayName && <span>, {user.displayName}</span>}
        </>
      }
      description="Manage your teachings and questions, check what is live, and keep everything up to date."
      actions={
        <>
          <Button asChild className="px-5">
            <Link href={paths.teacher.newTeachingPage()}>
              <Plus />
              <span>Add Teaching</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="px-5">
            <Link href={paths.teacher.newQuestionPage()}>
              <MessageCircleQuestion />
              <span>Add Question</span>
            </Link>
          </Button>
        </>
      }
    />
  );
};

export default TeacherGreeting;

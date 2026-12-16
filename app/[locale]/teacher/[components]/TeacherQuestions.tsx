"use client";

import { getQuestions } from "@/actions/teaching-actions";
import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Link2, MessageCircleQuestion, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PriorityChip, formatDate } from "./TeacherUi";

type Question = Awaited<ReturnType<typeof getQuestions>>[number];

const COLLAPSED = 5;

const TeacherQuestions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      setQuestions(await getQuestions());
      setIsLoading(false);
    };
    load();
  }, []);

  const shown = expanded ? questions : questions.slice(0, COLLAPSED);

  return (
    <section className="w-full flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-hanken font-bold text-xl text-[#222]">Questions</h2>
          {!isLoading && (
            <span className="text-sm font-semibold text-[#666] bg-gray-100 border border-gray-200 rounded-full px-2.5 py-0.5">
              {questions.length}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <Button asChild variant="ghost" size="sm" className="text-[#555]">
            <Link href={paths.main.questions()}>
              <span>Public page</span>
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href={paths.teacher.newQuestionPage()}>
              <Plus />
              <span>Add Question</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm divide-y divide-gray-100">
        {isLoading &&
          Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="px-5 py-4 space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}

        {!isLoading && questions.length === 0 && (
          <div className="py-12 px-6 flex flex-col items-center text-center gap-2">
            <MessageCircleQuestion className="text-[#999]" size={30} />
            <p className="font-semibold text-[#333]">No questions yet</p>
            <p className="text-sm text-[#777]">Questions you add will be listed here.</p>
          </div>
        )}

        {!isLoading &&
          shown.map((question) => {
            const isOpen = openId === question.id;
            return (
              <div key={question.id} className="px-5 py-4">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : question.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4 cursor-pointer"
                >
                  <PriorityChip
                    priority={question.priority}
                    priorityRank={question.priorityRank}
                    className="w-fit sm:w-24 sm:justify-center shrink-0 sm:mt-0.5"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="font-semibold text-[#222] hover:underline underline-offset-4">
                      {question.title}
                    </p>
                    <p
                      className={`text-sm text-[#666] whitespace-pre-wrap ${isOpen ? "" : "line-clamp-2"}`}
                    >
                      {question.content}
                    </p>
                  </div>
                  <div className="flex sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs text-[#888] shrink-0">
                    <span>{formatDate(question.updatedAt)}</span>
                    {question.linkId && (
                      <span className="flex items-center gap-1 font-mono">
                        <Link2 size={12} />
                        {question.linkId}
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
      </div>

      {!isLoading && questions.length > COLLAPSED && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="w-fit self-center font-bold text-sm text-[#777] underline underline-offset-4 hover:text-[#333] transition-colors cursor-pointer"
        >
          {expanded ? "Show fewer" : `Show all ${questions.length} questions`}
        </button>
      )}
    </section>
  );
};

export default TeacherQuestions;

"use client";

import { deleteQuestion, getQuestions, markQuestionTranslated, prepareQuestionTranslation } from "@/actions/question-actions";
import { paths } from "@/app/paths";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { runTranslations } from "@/lib/run-translations";
import { languages } from "@/actions/action-helpers";
import { ArrowRight, Languages, Link2, MessageCircleQuestion, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PriorityChip, formatDate } from "./TeacherUi";

type Question = Awaited<ReturnType<typeof getQuestions>>[number];

const COLLAPSED = 5;

const TeacherQuestions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [translating, setTranslating] = useState<{ id: string; done: number; total: number } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Question | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      setQuestions(await getQuestions());
      setIsLoading(false);
    };
    load();
  }, []);

  const shown = expanded ? questions : questions.slice(0, COLLAPSED);

  const translateQuestion = async (id: string) => {
    if (translating) return;
    setTranslating({ id, done: 0, total: 0 });
    try {
      const missing = await prepareQuestionTranslation(id);
      setTranslating({ id, done: 0, total: missing.length });
      const failed = await runTranslations(
        id,
        missing,
        (_, status) => {
          if (status === "done" || status === "failed")
            setTranslating((prev) => (prev ? { ...prev, done: prev.done + 1 } : prev));
        },
        { kind: "question" },
      );
      if (failed.length) throw new Error("Translations failed");
      await markQuestionTranslated(id);
      setQuestions((prev) => prev.map((item) => (item.id === id ? { ...item, isTranslated: true } : item)));
      toast.success("Question translated", { description: `It now appears in all ${languages.length + 1} languages.` });
    } catch {
      toast.error("Some translations failed", { description: "Languages that failed show English for now. Try again in a moment." });
    } finally {
      setTranslating(null);
    }
  };

  const confirmDelete = () => {
    const target = deleteTarget;
    if (!target) return;
    toast.promise(
      async () => {
        await deleteQuestion(target.id);
        setQuestions((prev) => prev.filter((item) => item.id !== target.id));
      },
      {
        loading: "Deleting...",
        success: () => "Question deleted",
        error: "The question was not deleted",
      },
    );
    setDeleteTarget(null);
  };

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
            const isTranslating = translating?.id === question.id;
            return (
              <div key={question.id} className="px-5 py-4 flex flex-col gap-3" data-question-row>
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
                    <p className="font-semibold text-[#222] hover:underline underline-offset-4 wrap-anywhere">
                      {question.title}
                    </p>
                    <p
                      className={`text-sm text-[#666] whitespace-pre-wrap wrap-anywhere ${isOpen ? "" : "line-clamp-2"}`}
                    >
                      {question.content}
                    </p>
                  </div>
                  <span className="text-xs text-[#888] shrink-0 sm:mt-0.5">{formatDate(question.updatedAt)}</span>
                </button>

                <div className="flex flex-col gap-3 sm:ps-28">
                  {!question.isTranslated && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                      <span className="min-w-0">English only. Other languages show the English text for now.</span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 shrink-0"
                        disabled={!!translating}
                        onClick={() => translateQuestion(question.id)}
                      >
                        <Languages />
                        {isTranslating
                          ? `Translating${translating?.total ? ` ${translating.done}/${translating.total}` : "…"}`
                          : "Translate"}
                      </Button>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {question.linkId && (
                      <span
                        className="flex flex-1 basis-48 items-start gap-1 font-mono text-xs text-[#888] min-w-0"
                        title={question.linkId}
                      >
                        <Link2 size={12} className="shrink-0 mt-0.5" />
                        <span className={`min-w-0 ${isOpen ? "wrap-anywhere" : "truncate"}`}>{question.linkId}</span>
                      </span>
                    )}
                    <div className="flex items-center gap-2 ms-auto shrink-0">
                      <Button asChild size="sm" variant="outline" className="h-8">
                        <Link href={paths.teacher.editQuestionPage(question.id)}>
                          <Pencil />
                          <span>Edit</span>
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                        disabled={isTranslating}
                        onClick={() => setDeleteTarget(question)}
                      >
                        <Trash2 />
                        <span>Delete</span>
                      </Button>
                    </div>
                  </div>
                </div>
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

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="wrap-anywhere">Delete “{deleteTarget?.title}”?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the question and its {languages.length} translations. It cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
};

export default TeacherQuestions;

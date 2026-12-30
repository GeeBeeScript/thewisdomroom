"use client";

import TeacherNavigation from "@/components/TeacherNavigation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addQuestion } from "@/actions/question-actions";
import { translationCodes } from "@/lib/run-translations";
import { paths } from "@/app/paths";
import MainFooter from "../../main/[components]/MainFooter";
import { FormCard, TeacherPageHeader } from "../[components]/TeacherUi";
import QuestionForm, { useQuestionTranslation, type QuestionValues } from "../[components]/QuestionForm";
import TranslationProgress from "../[components]/TranslationProgress";

const NewQuestion = () => {
  const router = useRouter();
  const [questionId, setQuestionId] = useState<string | null>(null);
  const { statuses, busy, setBusy, failedCodes, translate, progressRef } = useQuestionTranslation();

  const submit = async (values: QuestionValues) => {
    if (busy || questionId) return;
    setBusy(true);
    let id: string;
    try {
      id = await addQuestion(values);
    } catch {
      setBusy(false);
      toast.error("Item was not added", {
        description: "The new question was not submitted",
        position: "top-center",
      });
      return;
    }
    setQuestionId(id);
    toast.success("Question added", {
      description: "It is live in English. Translating it now.",
      position: "top-center",
    });
    await translate(id, translationCodes);
  };

  return (
    <main className="min-h-screen w-full flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
        <TeacherPageHeader
          backHref={paths.teacher.teacherPage()}
          eyebrow="New question"
          title="Add a Question"
          description="Questions appear in the Popular Questions list on the home page and on the Questions page, ordered by priority. Each one is translated into every language; until a translation is ready, that language shows the English text."
        />
        {questionId && Object.keys(statuses).length > 0 && (
          <TranslationProgress
            ref={progressRef}
            statuses={statuses}
            busy={busy}
            onRetry={() => translate(questionId, failedCodes)}
          />
        )}
        <FormCard title="Values" description="Title, content and link ID are all required.">
          <QuestionForm
            idPrefix="new-question"
            disabled={busy || !!questionId}
            submitLabel="Submit"
            dialogTitle="Make Submission"
            dialogDescription="This question will be added and visible to everyone straight away, then translated into every language. Translating can take a minute; please keep this page open."
            onSubmit={submit}
            onBack={() => router.push(paths.teacher.teacherPage())}
          />
        </FormCard>
      </div>
      <MainFooter />
    </main>
  );
};

export default NewQuestion;

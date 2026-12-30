"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import TeacherNavigation from "@/components/TeacherNavigation";
import MainFooter from "@/app/[locale]/main/[components]/MainFooter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getTeacherQuestion, updateQuestion } from "@/actions/question-actions";
import { translationCodes } from "@/lib/run-translations";
import { paths } from "@/app/paths";
import { FormCard, TeacherPageHeader } from "../../[components]/TeacherUi";
import QuestionForm, { useQuestionTranslation, type QuestionValues } from "../../[components]/QuestionForm";
import TranslationProgress from "../../[components]/TranslationProgress";

type QuestionItem = NonNullable<Awaited<ReturnType<typeof getTeacherQuestion>>>;

const EditQuestion = ({ params }: { params: Promise<{ questionId: string }> }) => {
  const { questionId } = use(params);
  const router = useRouter();
  const [question, setQuestion] = useState<QuestionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [retranslating, setRetranslating] = useState(false);
  const { statuses, busy, setBusy, failedCodes, translate, progressRef } = useQuestionTranslation();

  useEffect(() => {
    getTeacherQuestion(questionId)
      .then((item) => setQuestion(item))
      .catch(() => setQuestion(null))
      .finally(() => setLoading(false));
  }, [questionId]);

  const submit = async (values: QuestionValues) => {
    if (busy || !question) return;
    setBusy(true);
    let result: Awaited<ReturnType<typeof updateQuestion>>;
    try {
      result = await updateQuestion({ id: question.id, ...values });
    } catch {
      setBusy(false);
      toast.error("Item was not updated", {
        description: "Your teacher session may have expired. Please log in again.",
        position: "top-center",
      });
      return;
    }
    if (result.retranslate) {
      setRetranslating(true);
      await translate(question.id, translationCodes, true);
      return;
    }
    toast.success("Item has been updated", {
      description: "Your modifications have been made",
      position: "top-center",
    });
    router.push(paths.teacher.teacherPage());
  };

  return (
    <main className="min-h-screen w-full flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
        <TeacherPageHeader
          backHref={paths.teacher.teacherPage()}
          eyebrow="Edit question"
          title={loading ? "Loading..." : question ? "Edit Question" : "Question not found"}
          description="Changing the title or content re-translates the question into every language. Changing only the link or priority does not."
        />

        {loading && (
          <div className="bg-white border rounded-xl p-6 space-y-5">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-60 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        )}

        {!loading && !question && (
          <div className="bg-white rounded-xl border border-dashed border-gray-300 py-16 px-6 flex flex-col items-center text-center gap-3">
            <p className="font-hanken font-bold text-lg text-[#333]">Item does not exist</p>
            <Button variant="outline" onClick={() => router.push(paths.teacher.teacherPage())}>
              Back to dashboard
            </Button>
          </div>
        )}

        {question && Object.keys(statuses).length > 0 && (
          <TranslationProgress
            ref={progressRef}
            statuses={statuses}
            busy={busy}
            onRetry={() => translate(question.id, failedCodes, true)}
          />
        )}

        {question && (
          <FormCard title="Values" description="Title, content and link ID are all required.">
            <QuestionForm
              idPrefix="edit-question"
              initial={{
                title: question.title,
                content: question.content,
                linkId: question.linkId ?? "",
                priorityRank: question.priorityRank ?? 2,
              }}
              disabled={busy || retranslating}
              submitLabel="Save"
              dialogTitle="Save changes?"
              dialogDescription="If you changed the title or content, every translation is redone; this can take a minute, so keep this page open. Until then each language keeps its previous translation."
              onSubmit={submit}
              onBack={() => router.push(paths.teacher.teacherPage())}
            />
          </FormCard>
        )}
      </div>
      <MainFooter />
    </main>
  );
};

export default EditQuestion;

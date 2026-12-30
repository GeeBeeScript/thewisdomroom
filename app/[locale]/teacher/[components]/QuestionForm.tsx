"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { markQuestionTranslated } from "@/actions/question-actions";
import { languages } from "@/actions/action-helpers";
import { runTranslations, type TranslationStatus } from "@/lib/run-translations";
import { paths } from "@/app/paths";
import { SELECTOPTIONS, selectClassName } from "./TeacherUi";

export interface QuestionValues {
  title: string;
  content: string;
  linkId: string;
  priority?: string;
  priorityRank: number;
}

export const useQuestionTranslation = () => {
  const router = useRouter();
  const [statuses, setStatuses] = useState<Record<string, TranslationStatus>>({});
  const [busy, setBusy] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!busy) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  useEffect(() => {
    if (busy && Object.keys(statuses).length) progressRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [busy, statuses]);

  const setStatus = (code: string, status: TranslationStatus) => setStatuses((prev) => ({ ...prev, [code]: status }));

  const failedCodes = Object.entries(statuses)
    .filter(([, s]) => s === "failed")
    .map(([c]) => c);

  const translate = async (id: string, codes: string[], force = false) => {
    setBusy(true);
    setStatuses((prev) => ({ ...prev, ...Object.fromEntries(codes.map((c) => [c, "pending" as TranslationStatus])) }));
    const failed = await runTranslations(id, codes, setStatus, { force, kind: "question" });
    if (failed.length) {
      setBusy(false);
      toast.error(`${failed.length} translation(s) failed`, {
        description: "Those languages show the English text for now. Retry them below.",
        position: "top-center",
      });
      return;
    }
    try {
      await markQuestionTranslated(id);
    } catch {
      setBusy(false);
      toast.error("Could not finish the translations", {
        description: "Some languages are missing. Retry below.",
        position: "top-center",
      });
      return;
    }
    toast.success("Question translated", {
      description: `It now appears in all ${languages.length + 1} languages`,
      position: "top-center",
    });
    router.push(paths.teacher.teacherPage());
  };

  return { statuses, busy, setBusy, failedCodes, translate, progressRef };
};

interface QuestionFormProps {
  initial?: Partial<QuestionValues>;
  disabled?: boolean;
  submitLabel: string;
  dialogTitle: string;
  dialogDescription: string;
  idPrefix: string;
  onSubmit: (values: QuestionValues) => void;
  onBack: () => void;
}

const QuestionForm = ({
  initial,
  disabled,
  submitLabel,
  dialogTitle,
  dialogDescription,
  idPrefix,
  onSubmit,
  onBack,
}: QuestionFormProps) => {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [linkId, setLinkId] = useState(initial?.linkId ?? "");
  const [priorityRank, setPriorityRank] = useState<number>(initial?.priorityRank ?? 2);
  const complete = Boolean(title.trim() && content.trim() && linkId.trim());

  const submit = () => {
    if (!complete) {
      toast.error("Fill in every field", {
        description: "Title, content and link are all required.",
        position: "top-center",
      });
      return;
    }
    onSubmit({
      title: title.trim(),
      content: content.trim(),
      linkId: linkId.trim(),
      priority: SELECTOPTIONS.find((item) => item.priorityRank === priorityRank)?.priority,
      priorityRank,
    });
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-title`}>Title</FieldLabel>
          <Input
            id={`${idPrefix}-title`}
            placeholder="e.g, Who is Man?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={disabled}
            required
          />
        </Field>

        <Field>
          <FieldLabel htmlFor={`${idPrefix}-content`}>Content</FieldLabel>
          <Textarea
            id={`${idPrefix}-content`}
            placeholder="Man became three in Genesis 2:7 ..."
            className="resize-y min-h-60 max-h-[60vh] overflow-y-auto leading-7"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={disabled}
            required
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 rounded-lg bg-gray-200/40 p-4">
          <Field className="min-w-0">
            <FieldLabel htmlFor={`${idPrefix}-link`}>Link Id</FieldLabel>
            <Input
              id={`${idPrefix}-link`}
              className="font-mono bg-white"
              value={linkId}
              onChange={(e) => setLinkId(e.target.value)}
              disabled={disabled}
              required
            />
            <FieldDescription>
              Paste the related teaching&apos;s link or ID. Readers get a &quot;Read source teaching&quot; button that opens it.
            </FieldDescription>
          </Field>
          <Field className="min-w-0">
            <FieldLabel htmlFor={`${idPrefix}-priority`}>Display Priority</FieldLabel>
            <select
              id={`${idPrefix}-priority`}
              value={priorityRank}
              onChange={(e) => setPriorityRank(+e.target.value)}
              disabled={disabled}
              className={`${selectClassName} bg-white`}
            >
              {SELECTOPTIONS.map(({ priority, priorityRank: rank }) => (
                <option key={rank} value={rank}>
                  {priority}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-2">
          <Button variant="outline" type="button" className="sm:w-36" onClick={onBack}>
            Go Back
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" className="sm:w-36" disabled={disabled}>
                {submitLabel}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{dialogTitle}</AlertDialogTitle>
                <AlertDialogDescription>{dialogDescription}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={submit}>{submitLabel}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </FieldGroup>
    </form>
  );
};

export default QuestionForm;

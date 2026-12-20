import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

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

import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TeacherForm } from "@/app/context/teaching-form-context";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { paths } from "@/app/paths";
import { Check, Loader2, MoveLeft, X } from "lucide-react";
import { FormCard } from "../../[components]/TeacherUi";
import { publishTeaching } from "@/actions/teaching-actions";
import { languages } from "@/actions/action-helpers";
import { runTranslations, translationCodes, type TranslationStatus } from "@/lib/run-translations";

interface AddTeachingSecondProps {
  switchPage: (value: boolean) => void;
  firstPageEnded: boolean;
}

const AddTeachingSecond = (props: AddTeachingSecondProps) => {
  const { postSecondContent, submitPostContent } = TeacherForm()
  const contentRef = useRef<HTMLTextAreaElement>(null)
  const commentRef = useRef<HTMLTextAreaElement>(null)
  const router = useRouter()
  const [teachingId, setTeachingId] = useState<string | null>(null)
  const [statuses, setStatuses] = useState<Record<string, TranslationStatus>>({})
  const [busy, setBusy] = useState(false)

  const setStatus = (code: string, status: TranslationStatus) =>
    setStatuses((prev) => ({ ...prev, [code]: status }))

  const failedCodes = Object.entries(statuses).filter(([, s]) => s === "failed").map(([c]) => c)

  useEffect(() => {
    if (!busy) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [busy])

  const translateAndPublish = async (id: string, codes: string[]) => {
    setBusy(true)
    const failed = await runTranslations(id, codes, setStatus)
    if (failed.length) {
      setBusy(false)
      toast.error(`${failed.length} translation(s) failed`, {
        description: "Retry the failed languages below.",
        position: "top-center"
      })
      return
    }
    try {
      await publishTeaching(id)
    } catch {
      setBusy(false)
      toast.error("Could not publish", {
        description: "Some translations are missing. Retry below.",
        position: "top-center"
      })
      return
    }
    toast.success("Teaching published", {
      description: "All translations are complete.",
      position: "top-center"
    })
    router.push(paths.teacher.teacherPage())
  }

  const goBackHandler = () => {
    props.switchPage(false);
  };

  const handleSecondPost = () => {
    postSecondContent({
      comment: commentRef.current?.value,
      content: contentRef.current?.value
    })
  }

  const handleFinalSubmit = async () => {
    if (busy || teachingId) return
    setBusy(true)
    let id: string
    try {
      id = await submitPostContent()
    } catch {
      setBusy(false)
      toast.error("Teaching was not added", {
        description: "Check that every field is filled in. If it still fails, log in again.",
        position: "top-center"
      });
      return
    }
    setTeachingId(id)
    setStatuses(Object.fromEntries(translationCodes.map((c) => [c, "pending" as TranslationStatus])))
    await translateAndPublish(id, translationCodes)
  };
  return (
    <div
      className={`w-full animate-in fade-in slide-in-from-right-5 duration-300 ${
        props.firstPageEnded ? "" : "hidden"
      }`}
    >
      <FormCard
        title="Almost done..."
        description="Add the full teaching. Line breaks are kept exactly as you type them."
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="new-teaching-content">Content</FieldLabel>
              <Textarea
                id="new-teaching-content"
                placeholder="Add your main content here"
                className="resize-y min-h-75 max-h-[65vh] overflow-y-auto leading-7"
                ref={contentRef}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="new-teaching-comments">Comments</FieldLabel>
              <Textarea
                id="new-teaching-comments"
                placeholder="You can add any reminders to yourself here (only visible to you)"
                className="resize-y min-h-24 bg-gray-200/40"
                ref={commentRef}
              />
              <FieldDescription>Private note, shown only on your teacher pages.</FieldDescription>
            </Field>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-2">
              <Button
                variant="outline"
                type="button"
                className="sm:w-36"
                onClick={goBackHandler}
                disabled={busy || !!teachingId}
              >
                <MoveLeft />
                Go Back
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    type="button"
                    className="sm:w-36"
                    onClick={handleSecondPost}
                    disabled={busy || !!teachingId}
                  >
                    Submit
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Make Submission
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      The teaching will be translated into {languages.length} languages and
                      published once every translation is complete. This can take a few minutes.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleFinalSubmit}>Submit</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </FieldGroup>
        </form>
        {teachingId && (
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5" aria-live="polite">
            <p className="font-semibold text-[#222]">
              {busy ? "Translating…" : failedCodes.length ? "Some translations failed" : "Translations complete"}
            </p>
            <p className="text-sm text-[#666] mt-1">This can take a few minutes. Please keep this page open.</p>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {languages.map(({ code, name }) => {
                const status = statuses[code] ?? "pending"
                return (
                  <li key={code} className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2 text-sm">
                    {status === "done" && <Check size={16} className="text-green-600 shrink-0" />}
                    {status === "failed" && <X size={16} className="text-red-600 shrink-0" />}
                    {status === "running" && <Loader2 size={16} className="animate-spin text-[#666] shrink-0" />}
                    {status === "pending" && <span className="size-4 rounded-full border border-gray-300 shrink-0" />}
                    <span className="truncate">{name}</span>
                  </li>
                )
              })}
            </ul>
            {!busy && failedCodes.length > 0 && (
              <Button type="button" className="mt-4" onClick={() => translateAndPublish(teachingId, failedCodes)}>
                Retry failed languages
              </Button>
            )}
          </div>
        )}
      </FormCard>
    </div>
  );
};

export default AddTeachingSecond;

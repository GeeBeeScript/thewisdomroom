"use client";

import TeacherNavigation from "@/components/TeacherNavigation";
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
import { Button } from "@/components/ui/button";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { addQuestion } from "@/actions/teaching-actions";
import { paths } from "@/app/paths";
import MainFooter from "../../main/[components]/MainFooter";
import { FormCard, TeacherPageHeader, selectClassName } from "../[components]/TeacherUi";

export const SELECTOPTIONS = [
  {
    priority: "Very high",
    priorityRank: 1,
  },
  {
    priority: "High",
    priorityRank: 2,
  },
  {
    priority: "Moderate",
    priorityRank: 3,
  },
  {
    priority: "Low",
    priorityRank: 4,
  },
];

const NewQuestion = () => {
  const titleRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const linkIdRef = useRef<HTMLInputElement>(null);
  const [priorityValue, setPriorityValue] = useState<number>(2);
  const router = useRouter();

  const onSelectOptionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPriorityValue(+e.target.value);
  };

  const goBackHandler = () => {
    router.back();
  };

  const handleFinalSubmit = async () => {
    if (
      !titleRef.current?.value ||
      !contentRef.current?.value ||
      !linkIdRef.current?.value
    ) {
      return;
    }
    const addQuestionPayload = {
      title: titleRef.current.value,
      content: contentRef.current.value,
      linkId: linkIdRef.current.value,
      priority: SELECTOPTIONS.find(
        (value) => value.priorityRank === +priorityValue,
      )?.priority,
      priorityRank: priorityValue,
    };

    try {
      await addQuestion(addQuestionPayload);
      toast.success("Item has been added", {
        description: "The new question has been submitted",
        position: "top-center",
      });
    } catch (err) {
      toast.error("Item was not added", {
        description: "The new question was not submitted",
        position: "top-center",
      });
    }
    router.push(paths.teacher.teacherPage());
  };

  return (
    <main className="min-h-screen w-full flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
        <TeacherPageHeader
          backHref={paths.teacher.teacherPage()}
          eyebrow="New question"
          title="Add a Question"
          description="Questions appear in the Popular Questions list on the home page and on the Questions page, ordered by priority."
        />
        <FormCard title="Values" description="Title, content and link ID are all required.">
          <form onSubmit={(e) => e.preventDefault()}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="new-question-title">Title</FieldLabel>
                <Input
                  id="new-question-title"
                  placeholder="e.g, Who is Man?"
                  ref={titleRef}
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="new-question-content">Content</FieldLabel>
                <Textarea
                  id="new-question-content"
                  placeholder="Man became three in Genesis 2:7 ..."
                  className="resize-y min-h-60 max-h-[60vh] overflow-y-auto leading-7"
                  ref={contentRef}
                  required
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 rounded-lg bg-gray-200/40 p-4">
                <Field>
                  <FieldLabel htmlFor="new-question-link">Link Id</FieldLabel>
                  <Input
                    id="new-question-link"
                    className="font-mono bg-white"
                    ref={linkIdRef}
                    required
                  />
                  <FieldDescription>The ID of the related teaching.</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="new-question-priority">Display Priority</FieldLabel>
                  <select
                    id="new-question-priority"
                    value={priorityValue}
                    onChange={onSelectOptionChange}
                    className={`${selectClassName} bg-white`}
                  >
                    {SELECTOPTIONS.map(({ priority, priorityRank }) => (
                      <option key={priorityRank} value={priorityRank}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-2">
                <Button
                  variant="outline"
                  type="button"
                  className="sm:w-36"
                  onClick={goBackHandler}
                >
                  Go Back
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button type="button" className="sm:w-36">
                      Submit
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Make Submission</AlertDialogTitle>
                      <AlertDialogDescription>
                        This submission will be added to the database. It will
                        be visible for everyone to see
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleFinalSubmit}>
                        Submit
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </FieldGroup>
          </form>
        </FormCard>
      </div>
      <MainFooter />
    </main>
  );
};

export default NewQuestion;

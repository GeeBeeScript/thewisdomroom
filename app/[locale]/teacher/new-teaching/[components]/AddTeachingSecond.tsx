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
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { paths } from "@/app/paths";
import { MoveLeft } from "lucide-react";
import { FormCard } from "../../[components]/TeacherUi";

interface AddTeachingSecondProps {
  switchPage: (value: boolean) => void;
  firstPageEnded: boolean;
}

const AddTeachingSecond = (props: AddTeachingSecondProps) => {
  const { postSecondContent, submitPostContent } = TeacherForm()
  const contentRef = useRef<HTMLTextAreaElement>(null)
  const commentRef = useRef<HTMLTextAreaElement>(null)
  const router = useRouter()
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
    try {
      await submitPostContent()
    } catch {
      toast.error("Teaching was not added", {
        description: "Check that every field is filled in. If it still fails, log in again.",
        position: "top-center"
      });
      return
    }
    toast.success("Event has been created", {
      description: "Your teaching has been submitted",
      position: "top-center"
    });
    router.push(paths.teacher.teacherPage())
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
              >
                <MoveLeft />
                Go Back
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button type="button" className="sm:w-36" onClick={handleSecondPost}>
                    Submit
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Make Submission
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This submission will be added to the database. It will be
                      visible for everyone to see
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
      </FormCard>
    </div>
  );
};

export default AddTeachingSecond;

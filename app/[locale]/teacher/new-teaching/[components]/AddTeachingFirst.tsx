"use client";

import { TeacherForm } from "@/app/context/teaching-form-context";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { MoveRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { useRef, useState } from "react";
import { SELECTOPTIONS } from "../../new-question/page";
import { paths } from "@/app/paths";
import { FEATURED_OPTIONS, FormCard, selectClassName } from "../../[components]/TeacherUi";

function randomHexColor(): string {
  const randomNumber = Math.floor(Math.random() * 0xffffff);
  return `#${randomNumber.toString(16).padStart(6, "0")}`;
}

interface AddTeachingFirstProps {
  switchPage: (value: boolean) => void;
  firstPageEnded: boolean;
}

const AddTeachingFirst = (props: AddTeachingFirstProps) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { postInitialContent } = TeacherForm();
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLInputElement>(null);
  const [featuredValue, setFeaturedValue] = useState<string>("");
  const [priorityValue, setPriorityValue] = useState<number>(2);
  const router = useRouter();

  const onSelectOptionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPriorityValue(+e.target.value);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setImageFile(event.target.files?.[0] ?? null);
  };

  const onProceedClickHandler = () => {
    const hexColor = randomHexColor();
    postInitialContent({
      title: titleRef.current?.value,
      imageUrl: undefined,
      imageColor: hexColor,
      description: descriptionRef.current?.value,
      featuredRank: featuredValue ? +featuredValue : null,
      priority: SELECTOPTIONS.find(
        (item) => item.priorityRank === priorityValue,
      )?.priority,
      priorityRank: priorityValue,
    });
    props.switchPage(true);
  };

  const onCloseHandler = () => {
    router.push(paths.teacher.teacherPage());
  };

  return (
    <div
      className={`w-full transition-all duration-500 ease-in-out ${
        !props.firstPageEnded ? "opacity-100" : "hidden opacity-0"
      }`}
    >
      <FormCard
        title="Set Details"
        description="The title and description appear on the teaching cards across the site."
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="new-teaching-title">Title</FieldLabel>
              <Input
                id="new-teaching-title"
                placeholder="e.g, The Meaning of Man "
                ref={titleRef}
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="new-teaching-description">Description</FieldLabel>
              <Input
                id="new-teaching-description"
                placeholder="A brief description of This Teaching"
                ref={descriptionRef}
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="new-teaching-thumbnail">Thumbnail</FieldLabel>
              <Input
                id="new-teaching-thumbnail"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="cursor-pointer"
              />
              <FieldDescription>
                {imageFile
                  ? `Selected: ${imageFile.name}`
                  : "Your image will be displayed as the banner for this teaching"}
              </FieldDescription>
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 rounded-lg bg-gray-200/40 p-4">
              <Field>
                <FieldLabel htmlFor="new-teaching-priority">Display Priority</FieldLabel>
                <select
                  id="new-teaching-priority"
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
              <Field>
                <FieldLabel htmlFor="new-teaching-featured">Feature on homepage</FieldLabel>
                <select
                  id="new-teaching-featured"
                  value={featuredValue}
                  onChange={(e) => setFeaturedValue(e.target.value)}
                  className={`${selectClassName} bg-white`}
                >
                  {FEATURED_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </Field>
              <FieldDescription className="sm:col-span-2">
                A featured teaching appears on the homepage once it is published. Choosing a slot that is
                already in use replaces the teaching shown there.
              </FieldDescription>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-2">
              <Button
                variant="outline"
                type="button"
                className="sm:w-36"
                onClick={onCloseHandler}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="sm:w-36"
                onClick={onProceedClickHandler}
              >
                Proceed
                <MoveRight />
              </Button>
            </div>
          </FieldGroup>
        </form>
      </FormCard>
    </div>
  );
};

export default AddTeachingFirst;

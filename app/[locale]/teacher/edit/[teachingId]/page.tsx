"use client";

import TeacherNavigation from "@/components/TeacherNavigation";
import MainFooter from "@/app/[locale]/main/[components]/MainFooter";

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
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

import { useState, useRef, useEffect, use } from "react";

import { Textarea } from "@/components/ui/textarea";
import { getLinkOptions, getTeacherTeaching, publishTeaching, updateTeaching } from "@/actions/teaching-actions";
import { languages } from "@/actions/action-helpers";
import { runTranslations, translationCodes, type TranslationStatus } from "@/lib/run-translations";
import { useRouter } from "next/navigation";
import { SELECTOPTIONS } from "../../new-question/page";
import { paths } from "@/app/paths";
import Link from "next/link";
import { ExternalLink, Eye } from "lucide-react";
import {
  FormCard,
  TeacherPageHeader,
  formatDate,
  selectClassName,
  FEATURED_OPTIONS,
} from "../../[components]/TeacherUi";
import TranslationProgress from "../../[components]/TranslationProgress";
import TeachingImagesField from "../../[components]/TeachingImagesField";
import TeachingLinksField, { type LinkOption } from "../../[components]/TeachingLinksField";
import { discardUploadedImages } from "@/actions/image-actions";
import { savedImageItems, uploadImages, type ImageItem } from "@/lib/upload-images";
import { imageUrl } from "@/lib/teaching-images";
import Image from "next/image";

interface editPageProps {
  params: Promise<{
    tag: string;
    teachingId: string;
  }>;
}

type particularTeachingItem = NonNullable<Awaited<ReturnType<typeof getTeacherTeaching>>>;

const EditTeaching = ({ params }: editPageProps) => {
  const { teachingId } = use(params);

  const [imageItems, setImageItems] = useState<ImageItem[]>([]);
  const [coverId, setCoverId] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLInputElement>(null);
  const [featuredValue, setFeaturedValue] = useState<string>("");
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const commentRef = useRef<HTMLTextAreaElement>(null);
  const [priorityValue, setPriorityValue] = useState<number>(2);
  const [linkOptions, setLinkOptions] = useState<LinkOption[] | null>(null);
  const [previousLinks, setPreviousLinks] = useState<string[]>([]);
  const [nextLinks, setNextLinks] = useState<string[]>([]);

  const router = useRouter();

  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [teachingItems, setTeachingItems] =
    useState<particularTeachingItem | null>(null);
  const [statuses, setStatuses] = useState<Record<string, TranslationStatus>>({});
  const [busy, setBusy] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const setStatus = (code: string, status: TranslationStatus) =>
    setStatuses((prev) => ({ ...prev, [code]: status }));

  const coverItem = imageItems.find((item) => item.id === coverId) ?? imageItems[0];

  const failedCodes = Object.entries(statuses).filter(([, s]) => s === "failed").map(([c]) => c);

  useEffect(() => {
    if (!busy) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  useEffect(() => {
    if (busy) progressRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [busy]);

  const onSelectOptionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPriorityValue(+e.target.value);
  };

  const retranslate = async (id: string, codes: string[]) => {
    setBusy(true);
    const failed = await runTranslations(id, codes, setStatus, { force: true });
    if (failed.length) {
      setBusy(false);
      toast.error(`${failed.length} translation(s) failed`, {
        description: "Those languages still show the previous version. Retry them below.",
        position: "top-center",
      });
      return;
    }
    try {
      await publishTeaching(id);
    } catch {
      setBusy(false);
      toast.error("Could not publish", {
        description: "Some translations are missing. Retry below.",
        position: "top-center",
      });
      return;
    }
    toast.success("Item has been updated", {
      description: `Your changes are live in all ${languages.length + 1} languages`,
      position: "top-center",
    });
    router.push(paths.teacher.teacherPage());
  };

  const teachingEditHandler = async () => {
    if (busy || !teachingItems) return;
    setBusy(true);
    let result: Awaited<ReturnType<typeof saveTeaching>>;
    const saveToast = toast.loading("Saving...", { position: "top-center" });
    try {
      result = await saveTeaching((done, total) => {
        if (total) toast.loading(`Uploading images (${done}/${total})...`, { id: saveToast, position: "top-center" });
      });
      toast.dismiss(saveToast);
    } catch (error) {
      toast.dismiss(saveToast);
      setBusy(false);
      const message = error instanceof Error ? error.message : "";
      toast.error("Item was not updated", {
        description: /image|upload|storage/i.test(message)
          ? `${message}. Check your connection and try again.`
          : "Your teacher session may have expired. Please log in again.",
        position: "top-center",
      });
      return;
    }
    if (result.retranslate) {
      setStatuses(Object.fromEntries(translationCodes.map((c) => [c, "pending" as TranslationStatus])));
      await retranslate(teachingItems.id, translationCodes);
      return;
    }
    toast.success("Item has been updated", {
      description: "Your modifications have been made",
      position: "top-center",
    });
    router.push(paths.teacher.teacherPage());
  };

  const saveTeaching = async (onImageProgress?: (done: number, total: number) => void) => {
    const { images, coverImage, uploaded } = await uploadImages(imageItems, coverId, onImageProgress).catch(
      async (error) => {
        await discardUploadedImages(error?.uploaded ?? []).catch(() => {});
        throw error;
      },
    );
    const fields = {
      id: teachingItems?.id,
      title: titleRef?.current?.value,
      description: descriptionRef?.current?.value,
      images,
      coverImage,
      priority: SELECTOPTIONS.find(
        (item) => item.priorityRank === priorityValue,
      )?.priority,
      priorityRank: priorityValue,
      mainContent: contentRef?.current?.value,
      comment: commentRef?.current?.value,
      featuredRank: featuredValue ? +featuredValue : null,
      ...(linkOptions ? { previous: previousLinks, next: nextLinks } : {}),
    };
    try {
      return await updateTeaching(fields);
    } catch (error) {
      await discardUploadedImages(uploaded).catch(() => {});
      throw error;
    }
  };

  const goBackHandler = () => {
    router.push(paths.teacher.teacherPage());
  };

  useEffect(() => {
    const getField = async () => {
      setLoading(true);
      const particularTeaching = await getTeacherTeaching(teachingId);
      setLoading(false);

      if (!particularTeaching) {
        setError(true);
        return;
      }
      setTeachingItems(particularTeaching);
      setPriorityValue(particularTeaching.priorityRank ?? 2);
      setImageItems(savedImageItems(particularTeaching.images));
      setCoverId(particularTeaching.image);
      setFeaturedValue(particularTeaching.featuredRank ? String(particularTeaching.featuredRank) : "");
      if (particularTeaching.transactionGroupId) {
        getLinkOptions(particularTeaching.transactionGroupId)
          .then(({ teachings, previous, next }) => {
            setPreviousLinks(previous);
            setNextLinks(next);
            setLinkOptions(teachings);
          })
          .catch(() => setLinkOptions(null));
      }
    };

    getField();
  }, [teachingId]);

  return (
    <main className="min-h-screen flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="flex-1 w-full max-w-290 mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
        <TeacherPageHeader
          backHref={paths.teacher.teacherPage()}
          eyebrow="Edit teaching"
          title={loading ? "Loading..." : teachingItems?.title ?? "Edit Your Teaching"}
          actions={
            teachingItems && (
              <>
                <Button asChild variant="outline" size="sm">
                  <Link href={paths.teacher.viewTeachingPage(teachingItems.id)}>
                    <Eye />
                    <span>Preview</span>
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link href={paths.main.viewTeaching(teachingItems.transactionGroupId ?? teachingItems.id)}>
                    <ExternalLink />
                    <span>Public page</span>
                  </Link>
                </Button>
              </>
            )
          }
        />

        {error && !loading && (
          <div className="bg-white rounded-xl border border-dashed border-gray-300 py-16 px-6 flex flex-col items-center text-center gap-3">
            <p className="font-hanken font-bold text-lg text-[#333]">Item does not exist</p>
            <Button variant="outline" onClick={goBackHandler}>
              Back to dashboard
            </Button>
          </div>
        )}

        {!error && loading && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-6">
            <div className="bg-white border rounded-xl p-6 space-y-5">
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-80 w-full" />
            </div>
            <div className="bg-white border rounded-xl p-6 space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-full" />
            </div>
          </div>
        )}

        {Object.keys(statuses).length > 0 && teachingItems && (
          <TranslationProgress
            ref={progressRef}
            statuses={statuses}
            busy={busy}
            onRetry={() => retranslate(teachingItems.id, failedCodes)}
          />
        )}

        {!error && !loading && teachingItems && (
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-6 items-start"
          >
            <FormCard title="Make Changes" className="min-w-0">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="edit-teaching-title">Title</FieldLabel>
                  <Input
                    id="edit-teaching-title"
                    placeholder="e.g, The Meaning of Man "
                    ref={titleRef}
                    defaultValue={teachingItems.title}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="edit-teaching-description">Description</FieldLabel>
                  <Input
                    id="edit-teaching-description"
                    placeholder="A brief description of This Teaching"
                    ref={descriptionRef}
                    defaultValue={teachingItems.description}
                    required
                  />
                </Field>
                <TeachingImagesField
                  id="edit-teaching-images"
                  items={imageItems}
                  coverId={coverId}
                  onChange={(items, cover) => {
                    setImageItems(items);
                    setCoverId(cover);
                  }}
                  disabled={busy}
                />
                {teachingItems.transactionGroupId && (
                  <TeachingLinksField
                    id="edit-teaching-links"
                    options={linkOptions}
                    previous={previousLinks}
                    next={nextLinks}
                    onChange={(previous, next) => {
                      setPreviousLinks(previous);
                      setNextLinks(next);
                    }}
                    disabled={busy}
                  />
                )}
                <Field>
                  <FieldLabel htmlFor="edit-teaching-content">Content</FieldLabel>
                  <Textarea
                    id="edit-teaching-content"
                    placeholder="Add your main content here"
                    className="resize-y min-h-75 max-h-[70vh] overflow-y-auto leading-7"
                    defaultValue={teachingItems.mainContent}
                    ref={contentRef}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="edit-teaching-comments">Comments</FieldLabel>
                  <Textarea
                    id="edit-teaching-comments"
                    placeholder="You can add any reminders to yourself here (only visible to you)"
                    className="resize-y min-h-24 bg-gray-200/40"
                    defaultValue={teachingItems.comment}
                    ref={commentRef}
                  />
                  <FieldDescription>Private note, shown only on your teacher pages.</FieldDescription>
                </Field>
              </FieldGroup>
            </FormCard>

            <aside className="flex flex-col gap-4 lg:sticky lg:top-6">
              <section className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                {coverItem ? (
                  <div className="relative h-28 bg-gray-100">
                    <Image
                      src={coverItem.kind === "new" ? coverItem.preview : imageUrl(coverItem.key)}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="h-14"
                    style={{ backgroundColor: teachingItems.bannerColour || "pink" }}
                  />
                )}
                <div className="p-5">
                  <FieldGroup className="gap-5">
                    <Field>
                      <FieldLabel htmlFor="edit-teaching-priority">Display Priority</FieldLabel>
                      <select
                        id="edit-teaching-priority"
                        value={priorityValue}
                        onChange={onSelectOptionChange}
                        className={selectClassName}
                      >
                        {SELECTOPTIONS.map(({ priority, priorityRank }) => (
                          <option key={priorityRank} value={priorityRank}>
                            {priority}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="edit-teaching-featured">Feature on homepage</FieldLabel>
                      <select
                        id="edit-teaching-featured"
                        value={featuredValue}
                        onChange={(e) => setFeaturedValue(e.target.value)}
                        className={selectClassName}
                      >
                        {FEATURED_OPTIONS.map(({ value, label }) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <FieldDescription>
                        Choosing a slot that is already in use replaces the teaching shown there.
                      </FieldDescription>
                    </Field>
                  </FieldGroup>
                  <dl className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <dt className="font-chivo font-bold uppercase tracking-wider text-[#888]">Created</dt>
                      <dd className="text-[#444] mt-0.5">{formatDate(teachingItems.createdAt)}</dd>
                    </div>
                    <div>
                      <dt className="font-chivo font-bold uppercase tracking-wider text-[#888]">Updated</dt>
                      <dd className="text-[#444] mt-0.5">{formatDate(teachingItems.updatedAt)}</dd>
                    </div>
                  </dl>
                </div>
              </section>

              <div className="flex flex-col gap-2">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button type="button" className="w-full" disabled={busy}>
                      {busy ? "Saving…" : "Submit"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you sure you want to make these changes?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone and will permanently
                        make modifications. If you changed the title, description
                        or content, all {languages.length} translations will be redone.
                        This can take a few minutes. Images you removed or replaced
                        are deleted. Changing only the linked parts updates the links
                        without any re-translation.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={teachingEditHandler}>
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <Button
                  variant="outline"
                  type="button"
                  className="w-full"
                  onClick={goBackHandler}
                  disabled={busy}
                >
                  Go Back
                </Button>
              </div>
            </aside>
          </form>
        )}
      </div>
      <MainFooter />
    </main>
  );
};

export default EditTeaching;

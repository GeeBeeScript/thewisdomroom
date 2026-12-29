import { createTeaching } from "@/actions/teaching-actions";
import { discardUploadedImages } from "@/actions/image-actions";
import { uploadImages, type ImageItem } from "@/lib/upload-images";
import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  useContext,
} from "react";

interface TeacherFormType {
  isPosted: boolean | null;
  postInitialContent: ({
    title,
    imageItems,
    coverId,
    imageColor,
    description,
    featuredRank,
    priority,
    priorityRank,
    previous,
    next,
  }: firstPostContent) => void;
  postSecondContent: ({ content, comment }: secondPostContent) => void;
  submitPostContent: (onImageProgress?: (done: number, total: number) => void) => Promise<string>;
}

const TeacherFormContext = createContext<TeacherFormType | null>(null);

interface TeacherFormContextProviderProps {
  children: ReactNode;
}

interface firstPostContent {
  title?: string;
  imageItems?: ImageItem[];
  coverId?: string | null;
  imageColor?: string;
  description?: string;
  featuredRank?: number | null;
  priority?: string,
  priorityRank?: number,
  previous?: string[];
  next?: string[];
}

interface secondPostContent {
  content?: string;
  comment?: string;
}

interface TeachingFormData {
  title: string;
  imageItems: ImageItem[];
  coverId: string | null;
  imageColor: string;
  description: string;
  featuredRank: number | null;
  priority: string,
  priorityRank: number,
  previous: string[];
  next: string[];
  content: string;
  comment: string;
}

export const TeacherFormContextProvider = ({
  children,
}: TeacherFormContextProviderProps) => {
  const [isPosted, setIsPosted] = useState<boolean | null>(null);
  const [postContent, setPostContent] = useState<Partial<TeachingFormData>>({});

  const postInitialContent = ({
    title,
    imageItems,
    coverId,
    imageColor,
    description,
    featuredRank,
    priority,
    priorityRank,
    previous,
    next,
  }: firstPostContent) => {
    setPostContent({ title, imageItems, coverId, imageColor, description, featuredRank, priority, priorityRank, previous, next });
  };

  const postSecondContent = ({ content, comment }: secondPostContent) => {
    setPostContent((prevState) => {
      return { ...prevState, content, comment };
    });
  };

  const submitPostContent = async (onImageProgress?: (done: number, total: number) => void) => {
    // console.log(postContent);
    if (
      !postContent.title ||
      !postContent.imageColor ||
      !postContent.description ||
      !postContent.content
    ) {
      throw new Error("Missing required fields");
    }
    const { imageItems = [], coverId = null, ...fields } = postContent as TeachingFormData;
    const { images, coverImage, uploaded } = await uploadImages(imageItems, coverId, onImageProgress).catch(
      async (error) => {
        await discardUploadedImages(error?.uploaded ?? []).catch(() => {});
        throw error;
      },
    );
    try {
      return await createTeaching({ ...fields, images, coverImage, featuredRank: fields.featuredRank ?? null });
    } catch (error) {
      await discardUploadedImages(uploaded).catch(() => {});
      throw error;
    }
  };

  return (
    <TeacherFormContext.Provider
      value={{
        isPosted,
        postInitialContent,
        postSecondContent,
        submitPostContent,
      }}
    >
      {children}
    </TeacherFormContext.Provider>
  );
};

export const TeacherForm = (): TeacherFormType => {
  const context = useContext(TeacherFormContext);
  if (!context) {
    throw new Error(
      "TeacherFormContext must be used within an TeacherFormContextProvider",
    );
  }
  return context;
};

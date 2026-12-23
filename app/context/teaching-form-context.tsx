import { createTeaching } from "@/actions/teaching-actions";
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
    imageUrl,
    imageColor,
    description,
    featuredRank,
    priority,
    priorityRank,
  }: firstPostContent) => void;
  postSecondContent: ({ content, comment }: secondPostContent) => void;
  submitPostContent: () => Promise<string>;
}

const TeacherFormContext = createContext<TeacherFormType | null>(null);

interface TeacherFormContextProviderProps {
  children: ReactNode;
}

interface firstPostContent {
  title?: string;
  imageUrl?: string;
  imageColor?: string;
  description?: string;
  featuredRank?: number | null;
  priority?: string,
  priorityRank?: number,
}

interface secondPostContent {
  content?: string;
  comment?: string;
}

interface TeachingFormData {
  title: string;
  imageUrl: string;
  imageColor: string;
  description: string;
  featuredRank: number | null;
  priority: string,
  priorityRank: number,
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
    imageUrl,
    imageColor,
    description,
    featuredRank,
    priority,
    priorityRank,
  }: firstPostContent) => {
    setPostContent({ title, imageUrl, imageColor, description, featuredRank, priority, priorityRank });
  };

  const postSecondContent = ({ content, comment }: secondPostContent) => {
    setPostContent((prevState) => {
      return { ...prevState, content, comment };
    });
  };

  const submitPostContent = async () => {
    // console.log(postContent);
    if (
      !postContent.title ||
      !postContent.imageColor ||
      !postContent.description ||
      !postContent.content
    ) {
      throw new Error("Missing required fields");
    }
    return await createTeaching({ ...(postContent as TeachingFormData), featuredRank: postContent.featuredRank ?? null });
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

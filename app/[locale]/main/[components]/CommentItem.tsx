import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThumbsDown, ThumbsUp, UserRound } from "lucide-react";

interface UserComment {
    userid: string | undefined | null;
    name: string | undefined | null;
    usercomment: string;
    createdAt: string;
}


const CommentItem = ({ name, usercomment, createdAt }: UserComment) => {
  return (
    <div className="flex w-full gap-2 my-4">
      <div className="">
        <Avatar size="lg" className="bg-blue-500">
          <AvatarFallback>{name?.charAt(0)}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex flex-col justify-between gap-2 w-full">
        <div className="font-bold text-[0.8rem]">{name}</div>
        <div className="text-[1.1rem]">{usercomment}</div>
      
        <div className="bg-blue-500 w-full sm:w-[50%] border-b border-[#555]"></div>
      </div>
    </div>
  );
};

export default CommentItem;

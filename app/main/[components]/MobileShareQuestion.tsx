"use client";

import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MobileShareQuestion = () => {
  const [chatNameError, setChatNameError] = useState<boolean>(false);
  const chatRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const onSubmitAskChat = () => {
    if (chatRef.current?.value === "") {
      setChatNameError(true);
      return;
    }
    setChatNameError(false);
    router.push(`/main/AskAQuestion?username=${chatRef.current?.value}`);
  };

  const onChatNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length == 1) {
      setChatNameError(false);
    }
  };
  return (
    <section className="w-full lg:hidden mt-8 mb-10 px-2">
      <div className="bg-gray-100/90 rounded-lg px-3 sm:px-7 py-3 flex flex-col gap-2 justify-center items-start font-manrope w-full">
        <p className="font-bold text-[1.2rem] text-[#555]">
          Curious? Share a question
        </p>
        <div className="w-full">
          <form className="w-full py-2 border-b border-gray-400">
            <input
              type="text"
              placeholder="Your name"
              ref={chatRef}
              onChange={onChatNameChange}
              className="w-[70%] outline-0 border-0 ring-0 py-3 px-2"
            />
            <Button
              onClick={onSubmitAskChat}
              type="button"
              className="w-[30%] cursor-pointer from-primary via-primary/60 to-primary border-0 bg-transparent bg-linear-to-r bg-size-[200%_auto] hover:bg-transparent hover:bg-position-[99%_center]"
            >
              Ask Away
            </Button>
          </form>
          {chatNameError && (
            <div className="py-1 mt-2 mb-3 underline underline-offset-4 text-red-400 text-sm font-bold italic font-fira">
              Kindly add a name
            </div>
          )}
          <div className="py-1 my-2 underline underline-offset-4 text-[#555]">
            You'll be directed to a chat window
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileShareQuestion;

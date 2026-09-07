"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const NotFound = () => {
    const router = useRouter()

    const goBackHandler = () => {
        router.back()
    }
  return (
    <section className="w-full h-full font-manrope absolute top-0 left-0 z-10 bg-white flex flex-col justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-5">
        <div className="text-2xl flex space-x-3 items-center">
          <Image
            src="/icon.png"
            width={25}
            height={25}
            alt="TheWisdomRoom logo"
          />
          <h1 className="font-bold font-fraunces">TheWisdomRoom</h1>
        </div>
        <div className="w-full flex justify-center items-center gap-3">
          <div>This page could not be found</div>
          <div onClick={goBackHandler} className="cursor-pointer underline underline-offset-2 text-gray-500">
            Go back
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;

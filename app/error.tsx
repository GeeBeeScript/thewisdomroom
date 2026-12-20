"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { paths } from "./paths";

const ErrorPage = () => {
  return (
    <section className="w-full h-full font-manrope absolute top-0 left-0 z-10 bg-white flex flex-col justify-center items-center">
      <title>TheWisdomRoom</title>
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
          <div>There was an error</div>
          <Link className="underline underline-offset-2 text-gray-500" href={paths.homePage()}>
            Go back home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;

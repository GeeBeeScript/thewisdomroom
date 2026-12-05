"use client"

import React, { useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useTranslations } from "next-intl";

export const TeachingSkeletonLoader = () => {
  return (
    <Card className="snap-start w-[230px] shrink-0 md:w-full md:shrink">
      <CardHeader className="my-3">
        <Skeleton className="h-[100px] w-full" />
      </CardHeader>
      <CardContent className="flex flex-col gap-3 justify-start">
        <div className="space-y-1">
          <Skeleton className="h-4 w-3/3" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-2 w-3/3" />
          <Skeleton className="h-2 w-1/2" />
        </div>
      </CardContent>
      <CardContent className="my-3">
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  );
};

export const TeachingLoaders = () => {
  return (
    <>
      {Array.from({ length: 6 }, (_, index) => (
        <TeachingSkeletonLoader key={index} />
      ))}
    </>
  );
};

export const ViewTeachingsPageSkeletonLoader = () => {
  return (
    <Card
      className="
        relative snap-start
        max-[300px]:w-65 w-72
        shrink-0
        sm:w-full sm:shrink
      "
    >
      <CardHeader className="my-3">
        <Skeleton className="h-[100px] w-full" />
      </CardHeader>
      <CardContent className="flex flex-col gap-3 justify-start">
        <div className="space-y-1">
          <Skeleton className="h-4 w-3/3" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-2 w-3/3" />
          <Skeleton className="h-2 w-1/2" />
        </div>
      </CardContent>
      <CardContent className="my-3">
        <Skeleton className="h-10 w-full bg-gray-500" />
      </CardContent>
    </Card>
  );
};

export const ViewTeachingsPageLoader = () => {
  return (
    <>
      {Array.from({ length: 6 }, (_, index) => (
        <ViewTeachingsPageSkeletonLoader key={index} />
      ))}
    </>
  );
};

export const TeachingItemPageLoader = () => {
  return (
    <div className="relative flex-1 w-full px-10 py-4">
      <div className="w-full my-6">
        <div className="scroll-m-20 mb-4 space-y-4 text-center tracking-tight text-balance">
          <Skeleton className="h-8 w-full bg-gray-300" />
          <Skeleton className="h-8 w-full bg-gray-300" />
          <Skeleton className="h-8 w-full bg-gray-300" />
          <div className="sm:hidden space-y-4">
          <Skeleton className="h-8 w-full bg-gray-300" />
          <Skeleton className="h-8 w-full bg-gray-300" />
          </div>
        </div>
        <div className="mt-3 mb-6">
          <div>
            <blockquote className="mt-6 border-l-2 pl-6 italic space-y-2">
              <Skeleton className="h-3 w-full " />
              <Skeleton className="h-3 w-2/3 " />
            </blockquote>
          </div>
        </div>
        <Separator className="bg-[#999]" />
      </div>

      <div className="mt-8 w-full mb-5">
        <div className="space-y-4 text-[#222]">
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
        </div>
      </div>

      <div className="mt-8 w-full mb-5">
        <div className="space-y-4 text-[#222]">
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
        </div>
      </div>

      <div className="mt-8 w-full mb-5">
        <div className="space-y-4 text-[#222]">
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
          <Skeleton className="h-4 w-full " />
        </div>
      </div>

      <Separator className="bg-[#bebebe]" />
    </div>
  );
};

export const LoadingSpinner = () => {
  const t = useTranslations("LoadingComp")
  return (
    <div className="w-full h-full relative snap-start flex justify-center items-center">
      <p className="flex items-center gap-2 font-bold">
        <span>{t('loading')}</span>{" "}
        <span>
          <Spinner />
        </span>
      </p>
    </div>
  );
};

export const AdminLoader = () => {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");

    return () =>  {
      document.body.classList.remove("overflow-hidden")
    }
  }, [])
  return (
    <section className="w-full h-full absolute top-0 left-0 z-10 bg-white flex flex-col justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-5">
        <div className="text-2xl flex space-x-3 items-center">
          <Image src="/icon.png" width={25} height={25} alt="TheWisdomRoom logo"/>
          <h1 className="font-bold font-fraunces">TheWisdomRoom</h1>
        </div>
        <div className="w-full flex justify-center items-center">
          <div className="relative bg-gray-400 w-full rounded-lg h-1 overflow-hidden">
            <div className="h-1 bg-gray-700 w-[50%] absolute top-0 left-0 rounded-lg animate-move-loader"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client";

import IndexNavigation from "@/components/IndexNavigation";
import NoContentText from "../[components]/NoContentText";
import { ArrowLeft } from "lucide-react";

import { getPublicQuestions } from "@/actions/question-actions";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { INITIALQUESTIONITEMS } from "../[components]/MainPopQuestionsItem";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { paths } from "@/app/paths";

type QuestionItem = Pick<Awaited<ReturnType<typeof getPublicQuestions>>[number], "id" | "title" | "content"> & {
  source?: Awaited<ReturnType<typeof getPublicQuestions>>[number]["source"];
};

const Questions = () => {
  const [questionsArr, setQuestionsArr] = useState<QuestionItem[]>(
    INITIALQUESTIONITEMS,
  );
  const [readMoreIdArr, setReadMoreIdArr] = useState<string[]>([]);
  const router = useRouter()

  const t = useTranslations("QuestionsPage")
  const locale = useLocale()
 
  const toggleReadMore = (queId: string) => {
    if (readMoreIdArr.includes(queId)) {
      setReadMoreIdArr((prevArr) => prevArr.filter((item) => item !== queId));
      return;
    }
    setReadMoreIdArr((prevArr) => {
      return [...prevArr, queId];
    });
  };

  const readMoreValue = (id: string) => {
    const result = readMoreIdArr.includes(id) ? true : false;
    return result;
  };

  useEffect(() => {
    const storeReqQuestions = async () => {
      const questions = await getPublicQuestions(locale);
      setQuestionsArr(questions);
    };

    storeReqQuestions();
  }, [locale]);

  return (
    <>
      <IndexNavigation />
      <section className="bg-gray-50/50 w-full flex-1">
        <div className=" w-full flex flex-col gap-4 items-center font-manrope max-w-[90%] mx-auto my-7">
          <div className="relative flex justify-center items-center w-full">
            <h1 className="font-bold text-2xl">{t('title')}</h1>
            <div className="absolute top-0 left-0 cursor-pointer" onClick={() => router.back()}>
              <ArrowLeft />
            </div>
          </div>

          <div className="w-full">
            <Card className="w-full bg-gray-50/50 my-10">
              <CardContent>
                <Accordion
                  type="single"
                  collapsible
                  className="font-manrope w-full"
                >
                  {questionsArr.map((item) => (
                      <AccordionItem key={item.id} value={String(item.id)}>
                        <AccordionTrigger className="wrap-anywhere">{item.title}</AccordionTrigger>
                        <AccordionContent className="text-[#666] ">
                          <div className={`wrap-anywhere ${!readMoreValue(item.id) ? "line-clamp-7 md:line-clamp-3" : ""}`}>{item.content}</div>
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
                            <button
                              type="button"
                              onClick={() => toggleReadMore(item.id)}
                              aria-expanded={readMoreValue(item.id)}
                              className="font-bold text-[#444] underline underline-offset-4 hover:text-[#222] cursor-pointer"
                            >
                              {readMoreValue(item.id) ? t('readLess') : t('readMore')}
                            </button>
                            {item.source ? (
                              <Button asChild className="ms-auto">
                                <LocaleLink href={paths.main.viewTeaching(item.source.groupId, item.source.slug)}>
                                  <span>{t('readSource')}</span>
                                  <ArrowRight className="rtl:rotate-180" />
                                </LocaleLink>
                              </Button>
                            ) : null}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default Questions;

// onst [questionsArr, setQuestionsArr] = useState<Questions | itemValues>(items)
//   const [contentAmt, setContentAmt] = useState<number>(3)
//   const [readMoreIdArr, setReadMoreIdArr] = useState<string[]>([])

//   const toggleReadMore = (queId: string) => {
//    if (readMoreIdArr.includes(queId)) {
//     setReadMoreIdArr((prevArr) => (
//       prevArr.filter(item => item !== queId)
//     ))
//     return
//    }
//    setReadMoreIdArr((prevArr) => {
//     return [...prevArr, queId]
//   })
//   }

//   const readMoreValue = (id: string) => {
//     const result = readMoreIdArr.includes(id) ? true : false
//     return result
//   }

//   useEffect(() => {
//     const storeReqQuestions = async () => {
//       const questions = await getQuestions(10)
//       setQuestionsArr(questions)
//     }

//     storeReqQuestions()
//   }, [])
//   return (
//     <Card className="w-full bg-gray-50/50 my-10">
//       <CardHeader>
//         <CardTitle className="font-hanken text-2xl text-[#555]">
//           Popular Questions
//         </CardTitle>
//       </CardHeader>
//       <CardContent>
//         <Accordion type="single" collapsible className="font-manrope">
//           {questionsArr.filter((item, index) => index < contentAmt).map(item =>
//             <AccordionItem key={item.id} value={String(item.id)}>
//               <AccordionTrigger>{item.title}</AccordionTrigger>
//               <AccordionContent className="text-[#666] ">
//                 <div className="relative">
//                   <div className={`${!readMoreValue(item.id) ? "line-clamp-7 md:line-clamp-3" : ""}`}>{item.content}</div>
//                   {readMoreValue(item.id) ? (
//                     <div onClick={() => toggleReadMore(item.id)} className="font-bold bg-gray-50/50 shadow-2xl px-3 absolute bottom-0 right-0 cursor-pointer">
//                     Read less
//                   </div>
//                   ) : (
//                     <div onClick={() => toggleReadMore(item.id)} className="font-bold bg-gray-50/50 shadow-2xl px-3 absolute bottom-0 right-0 cursor-pointer">
//                     Read more
//                   </div>
//                   )}
//                 </div>
//               </AccordionContent>
//             </AccordionItem>
//           )}
//           {!(contentAmt > 3) ? (
//           <div onClick={() => setContentAmt(10)} className="font-bold pl-2 text-[#777] underline underline-offset-4 text-[0.8rem] my-3 hover:text-[#333] hover:underline-offset-2 transition-all duration-100 ease-in cursor-pointer">
//             See more
//           </div>

//           ) : (
//           <Link href="/main/Questions/" className="flex justify-end items-center font-bold pr-2 text-[#777] my-2 hover:text-[#333] hover:underline-offset-2 transition-all duration-100 ease-in cursor-pointer">
//               <div className="flex gap-1 border-b border-b-gray-400">
//                 <span>See all</span>
//                 <span><ArrowRight /></span>
//               </div>

//           </Link>
//           )}
//         </Accordion>
//       </CardContent>
//     </Card>
//   );

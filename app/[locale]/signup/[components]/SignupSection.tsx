"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { UserAuth } from "@/app/context/auth-context";
import { updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { paths } from "@/app/paths";
import Link from "next/link";
import { useTranslations } from "next-intl";

const SignupSection = () => {
  const { user, googleSignIn, logOut, emailPasswordSignup } = UserAuth();
  const nameInputRef = useRef<HTMLInputElement | null>(null)
  const emailInputRef = useRef<HTMLInputElement | null>(null)
  const passwordInputRef = useRef<HTMLInputElement | null>(null)
  const router = useRouter();
  console.log(user?.displayName);

  const t = useTranslations("SignUpPage")

  const handleSignIn = async () => {
    try {
      await googleSignIn();
    } catch (error) {
      console.log(error);
    }
  };

  const emailPasswordSignUpHandler = async () => {
   if (!emailInputRef.current?.value || !passwordInputRef.current?.value) return

    const displayName = nameInputRef.current?.value.trim()

    try {
      const response = await emailPasswordSignup(emailInputRef.current?.value, passwordInputRef.current?.value)
      if (displayName) {
        await updateProfile(response, { displayName })
      }
      console.log(response)
      emailInputRef.current.value = ""
      passwordInputRef.current.value = ""
    } catch(error) {
      console.log(error instanceof Error ? error.message : error)
    }
  }

  useEffect(() => {
    if (user) {
      router.push(paths.homePage())
    }
  }, [user, router])

  return (
    <FieldSet
      className="
        w-full
        max-w-sm sm:max-w-md
        mx-auto
        px-4 sm:px-6
        py-8 sm:py-6
        rounded-lg
        shadow-2xl
        bg-background
        font-manrope
        text-[#333]
      "
    >
      <div className="w-full max-sm:text-2xl text-2xl my-2 py-1 text-center font-semibold">{t('welcome')}</div>
      <FieldGroup className="space-y-1 gap-3 sm:max-2xl:gap-4">
        <Field>
          <FieldLabel htmlFor="name">{t('name')}</FieldLabel>
          <Input id="name" type="text" placeholder={t('nameExample')} ref={nameInputRef} />
          <FieldDescription>
            {t('chooseUniqueName')}
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="email">{t('email')}</FieldLabel>
          <Input id="email" type="email" placeholder={t('exampleEmail')} ref={emailInputRef}/>
          <FieldDescription>
            {t('chooseUniqueEmail')}
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">{t('password')}</FieldLabel>
          <Input id="password" type="password" placeholder="••••••••" ref={passwordInputRef}/>
          <FieldDescription>
            {t('characterLength')}
          </FieldDescription>
        </Field>

        <Field className="my-2">
          <Button className="w-full py-2" onClick={emailPasswordSignUpHandler}>{t('submit')}</Button>
        </Field>

        <Field>
          <Button
            className="w-full flex items-center gap-2 py-2"
            onClick={handleSignIn}
          >
            <Image src="/search.png" width={16} height={16} alt="Google Logo" />
            <span>{t('continueWithGoogle')}</span>
          </Button>
        </Field>

        <div>
          <Link href={paths.loginPage()} className="text-[#666] underline underline-offset-2">{t('logInInstead')}</Link>
        </div>
      </FieldGroup>
    </FieldSet>
  );
};

export default SignupSection;

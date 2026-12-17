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
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";
import { UserAuth } from "@/app/context/auth-context";
import { updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { paths } from "@/app/paths";
import Link from "next/link";
import { useTranslations } from "next-intl";

const SignupSection = () => {
  const { user, googleSignIn, emailPasswordSignup } = UserAuth();
  const nameInputRef = useRef<HTMLInputElement | null>(null)
  const emailInputRef = useRef<HTMLInputElement | null>(null)
  const passwordInputRef = useRef<HTMLInputElement | null>(null)
  const [pending, setPending] = useState<"email" | "google" | null>(null)
  const [failed, setFailed] = useState(false)
  const router = useRouter();

  const t = useTranslations("SignUpPage")

  const handleSignIn = async () => {
    setPending("google")
    try {
      await googleSignIn();
    } catch (error) {
      console.log(error);
    } finally {
      setPending(null)
    }
  };

  const emailPasswordSignUpHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailInputRef.current?.value || !passwordInputRef.current?.value) return

    const displayName = nameInputRef.current?.value.trim()

    setPending("email")
    setFailed(false)
    try {
      const response = await emailPasswordSignup(emailInputRef.current?.value, passwordInputRef.current?.value)
      if (displayName) {
        await updateProfile(response, { displayName })
      }
      emailInputRef.current.value = ""
      passwordInputRef.current.value = ""
    } catch(error) {
      console.log(error instanceof Error ? error.message : error)
      setFailed(true)
    } finally {
      setPending(null)
    }
  }

  useEffect(() => {
    if (user) {
      router.push(paths.homePage())
    }
  }, [user, router])

  return (
    <form onSubmit={emailPasswordSignUpHandler}>
      <FieldSet className="w-full font-manrope text-[#333]">
        <div className="flex flex-col items-center md:items-start gap-3 mb-1">
          <Image
            src="/icon.png"
            width={50}
            height={50}
            alt="TheWisdomRoom logo"
            className="h-11 w-auto md:hidden"
          />
          <h1 className="font-hanken font-bold text-3xl text-[#222] text-center md:text-left">
            {t('welcome')}
          </h1>
          <div className="h-[3px] w-12 rounded-full bg-zinc-950" />
        </div>

        <FieldGroup className="gap-5">
          <Field>
            <FieldLabel htmlFor="name">{t('name')}</FieldLabel>
            <Input
              id="name"
              type="text"
              autoComplete="name"
              placeholder={t('nameExample')}
              ref={nameInputRef}
              className="h-11"
            />
            <FieldDescription>{t('chooseUniqueName')}</FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="email">{t('email')}</FieldLabel>
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder={t('exampleEmail')}
              ref={emailInputRef}
              aria-invalid={failed || undefined}
              onChange={() => setFailed(false)}
              className="h-11"
            />
            <FieldDescription>{t('chooseUniqueEmail')}</FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="password">{t('password')}</FieldLabel>
            <Input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="••••••••"
              ref={passwordInputRef}
              aria-invalid={failed || undefined}
              onChange={() => setFailed(false)}
              className="h-11"
            />
            <FieldDescription>{t('characterLength')}</FieldDescription>
          </Field>

          <Button
            type="submit"
            className="w-full h-11 cursor-pointer bg-zinc-950 hover:bg-zinc-800"
            disabled={pending !== null}
          >
            {pending === "email" && <Spinner />}
            {t('submit')}
          </Button>

          <div className="h-px bg-gray-200" />

          <Button
            type="button"
            variant="outline"
            className="w-full h-11 flex items-center gap-2 cursor-pointer"
            onClick={handleSignIn}
            disabled={pending !== null}
          >
            {pending === "google" ? (
              <Spinner />
            ) : (
              <Image src="/search.png" width={16} height={16} alt="Google Logo" />
            )}
            <span>{t('continueWithGoogle')}</span>
          </Button>

          <p className="text-center text-sm">
            <Link
              href={paths.loginPage()}
              className="font-semibold text-[#222] underline underline-offset-4 decoration-gray-300 hover:decoration-[#222] transition-colors"
            >
              {t('logInInstead')}
            </Link>
          </p>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};

export default SignupSection;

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
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { UserAuth } from "@/app/context/auth-context";
import { paths } from "@/app/paths";
import { startTeacherSession } from "@/actions/auth-actions";
import { LockKeyhole } from "lucide-react";

const FormComponent = () => {
  const router = useRouter();
  const passwordInputRef = useRef<HTMLInputElement | null>(null);
  const [passwordError, setPasswordError] = useState({
    errorState: false,
    errorMessage: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, isLoading } = UserAuth();

  useEffect(() => {
    if (!user && !isLoading) {
      router.push(paths.loginPage());
    }
  }, [user, isLoading, router]);

  const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const result = await startTeacherSession(
        await user.getIdToken(),
        passwordInputRef.current?.value ?? "",
      );
      if (result.ok) {
        router.push(paths.teacher.teacherPage());
        router.refresh();
        return;
      }
      setPasswordError({ errorState: true, errorMessage: result.error });
    } catch {
      setPasswordError({ errorState: true, errorMessage: "Something went wrong, please try again" });
    }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={onSubmitHandler} className="w-full max-w-sm sm:max-w-md mx-auto">
      <FieldSet
        className="
          w-full
          px-4 sm:px-6
          py-8 sm:py-10
          rounded-lg
          shadow-2xl
          bg-background
          font-manrope
        "
      >
        <FieldGroup className="space-y-2">
          <div className="flex flex-col items-center text-center gap-2 mb-2">
            <span className="size-11 rounded-full bg-gray-200/60 flex items-center justify-center text-[#333]">
              <LockKeyhole size={20} />
            </span>
            <h1 className="font-hanken font-bold text-xl text-[#222]">Teacher access</h1>
            <p className="text-sm text-[#666]">
              Enter the teacher password to manage teachings and questions.
            </p>
          </div>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              ref={passwordInputRef}
            />
          </Field>

          {passwordError.errorState && (
            <FieldDescription className="text-destructive">
              {passwordError.errorMessage}
            </FieldDescription>
          )}

          <Field>
            <Button type="submit" className="w-full" disabled={!user || isSubmitting}>
              {isSubmitting && <Spinner />}
              Submit
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
};

export default FormComponent;

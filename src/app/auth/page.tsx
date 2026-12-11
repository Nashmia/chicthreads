"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import PageTitle from "@/components/PageTitle";
import { useAuth } from "@/context/AuthContext";

type FormValues = { email: string; password: string };

const input =
  "min-h-[52px] w-full border-2 border-ink bg-card px-4 font-mono text-base text-ink outline-none focus:border-orange";
const label = "font-mono text-[13px] font-bold uppercase tracking-[0.06em]";
const fieldError = "font-mono text-xs font-bold text-rust";

export default function AuthPage() {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { signUp, login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  function onSubmit({ email, password }: FormValues) {
    setError(null);
    const result = mode === "signup" ? signUp(email, password) : login(email, password);
    if (result.success) router.push("/");
    else setError(result.error);
  }

  const isSignup = mode === "signup";

  return (
    <div className="mx-auto max-w-[560px] px-5 pt-12 pb-28">
      <PageTitle label={isSignup ? "(New here)" : "(Welcome back)"}>{isSignup ? "Sign up" : "Login"}</PageTitle>

      <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)} noValidate>
        {error && (
          <div role="alert" className="border-2 border-ink bg-orange px-4 py-3 font-mono text-sm font-bold uppercase">
            {error}
          </div>
        )}
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" className={input} {...register("email", { required: "Email is required" })} />
          {errors.email && <span className={fieldError}>{errors.email.message}</span>}
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            className={input}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
              maxLength: { value: 12, message: "Password must be less than 12 characters" },
            })}
          />
          {errors.password && <span className={fieldError}>{errors.password.message}</span>}
        </div>
        <button type="submit" className="btn-ink min-h-[56px] text-[15px] tracking-[0.06em]">
          {isSignup ? "Sign up" : "Login"}
        </button>
      </form>

      <p className="mt-8 text-[15px] text-body">
        {isSignup ? "Already have an account? " : "Don't have an account? "}
        <button
          type="button"
          onClick={() => {
            setError(null);
            setMode(isSignup ? "login" : "signup");
          }}
          className="cursor-pointer font-mono font-bold uppercase text-ink underline hover:text-orange"
        >
          {isSignup ? "Login" : "Sign up"}
        </button>
      </p>
    </div>
  );
}

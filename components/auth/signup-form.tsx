"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpWithEmail } from "@/actions/auth";
import { signupSchema, type SignupInput } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignupForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  function onSubmit(values: SignupInput) {
    setServerError(null);
    startTransition(async () => {
      const result = await signUpWithEmail(values);
      if ("error" in result) {
        setServerError(result.error);
      } else {
        setSuccess(result.success);
      }
    });
  }

  if (success) {
    return (
      <div className="border border-volt/40 bg-volt/10 p-4">
        <p className="font-display font-semibold uppercase tracking-wide text-volt">
          Quase lá!
        </p>
        <p className="mt-1 text-sm text-paper/90">{success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="username">Nome de piloto</Label>
        <Input
          id="username"
          placeholder="ex: senna_do_grau"
          autoComplete="username"
          {...register("username")}
        />
        {errors.username && (
          <p className="text-sm text-signal">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          type="email"
          placeholder="piloto@exemplo.com"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-sm text-signal">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Senha</Label>
        <Input
          id="password"
          type="password"
          placeholder="Mínimo 6 caracteres"
          autoComplete="new-password"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-sm text-signal">{errors.password.message}</p>
        )}
      </div>

      {serverError && (
        <p className="border border-signal/40 bg-signal/10 p-3 text-sm text-signal">
          {serverError}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Alinhando no grid..." : "Criar conta grátis"}
      </Button>
    </form>
  );
}

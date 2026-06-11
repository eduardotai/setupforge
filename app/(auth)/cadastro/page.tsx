import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";
import { GoogleButton } from "@/components/auth/google-button";

export const metadata: Metadata = {
  title: "Criar conta — SetupForge",
};

export default function CadastroPage() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-volt">
        {"// Luzes apagando"}
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold uppercase">
        Entra no grid
      </h1>
      <p className="mt-2 text-steel">
        Conta grátis: setups comprovados + 3 análises de IA por mês.
      </p>

      <div className="mt-8">
        <GoogleButton label="Continuar com Google" />
      </div>

      <div className="my-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[11px] uppercase tracking-widest text-steel-dim">
          ou com e-mail
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <SignupForm />

      <p className="mt-8 text-center text-sm text-steel">
        Já tem conta?{" "}
        <Link
          href="/login"
          className="font-semibold text-volt hover:text-volt-bright"
        >
          Faz login
        </Link>
      </p>
    </div>
  );
}

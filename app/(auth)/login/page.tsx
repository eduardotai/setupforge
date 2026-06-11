import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { GoogleButton } from "@/components/auth/google-button";

export const metadata: Metadata = {
  title: "Entrar — SetupForge",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-volt">
        {"// Bem-vindo de volta"}
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold uppercase">
        De volta ao grid
      </h1>
      <p className="mt-2 text-steel">
        Entra pra acessar seus setups e o coach de IA.
      </p>

      {erro === "auth" && (
        <p className="mt-5 border border-signal/40 bg-signal/10 p-3 text-sm text-signal">
          Algo deu errado na autenticação. Tenta de novo.
        </p>
      )}

      <div className="mt-8">
        <GoogleButton label="Entrar com Google" />
      </div>

      <div className="my-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[11px] uppercase tracking-widest text-steel-dim">
          ou com e-mail
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <LoginForm />

      <p className="mt-8 text-center text-sm text-steel">
        Primeira vez aqui?{" "}
        <Link
          href="/cadastro"
          className="font-semibold text-volt hover:text-volt-bright"
        >
          Cria tua conta grátis
        </Link>
      </p>
    </div>
  );
}

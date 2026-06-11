import Link from "next/link";
import { Flag } from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      {/* ---- Painel da marca (desktop) ---- */}
      <aside className="relative hidden overflow-hidden border-r border-line bg-asphalt-deep lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="bg-telemetry absolute inset-0 opacity-50"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 80% at 30% 40%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 30% 40%, black 20%, transparent 75%)",
          }}
          aria-hidden
        />
        <div className="hazard absolute right-0 top-0 h-full w-1.5 opacity-60" aria-hidden />

        <Link href="/" className="relative flex items-center gap-2">
          <span className="flex size-8 items-center justify-center bg-volt text-asphalt-deep">
            <Flag className="size-4" strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-bold uppercase tracking-wide">
            Setup<span className="text-volt">Forge</span>
          </span>
        </Link>

        <div className="relative">
          <p className="font-display text-6xl font-extrabold uppercase leading-[0.9]">
            Quem não testa,
            <br />
            <span className="text-volt">não anda.</span>
          </p>
          <p className="mt-6 max-w-md text-lg text-steel">
            Setups comprovados, comunidade que vota e um coach de IA em
            português. Tua próxima volta rápida começa aqui.
          </p>
        </div>

        <p className="relative font-mono text-xs uppercase tracking-widest text-steel-dim">
          380+ setups públicos · 1.2k pilotos no grid
        </p>
      </aside>

      {/* ---- Formulário ---- */}
      <main className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}

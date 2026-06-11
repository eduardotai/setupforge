import Link from "next/link";
import { Flag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-asphalt-deep">
      {/* ---- CTA final ---- */}
      <div className="relative">
        <div
          className="bg-telemetry absolute inset-0 opacity-40"
          style={{
            maskImage:
              "radial-gradient(ellipse 70% 100% at 50% 0%, black, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 100% at 50% 0%, black, transparent 80%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-volt">
            {"// Luzes apagando"}
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-7xl">
            Bora pro <span className="text-volt">grid?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-steel">
            Cria a conta grátis, pega um setup comprovado e baixa teu tempo
            ainda hoje. O resto do grid não vai te esperar.
          </p>
          <Link
            href="/cadastro"
            className={cn(
              "mt-9",
              buttonVariants({ variant: "solid", size: "lg" })
            )}
          >
            Criar conta grátis
          </Link>
        </div>
      </div>

      <div className="hazard h-1.5 w-full opacity-70" aria-hidden />

      {/* ---- Footer ---- */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center bg-volt text-asphalt-deep">
                <Flag className="size-4" strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-bold uppercase tracking-wide">
                Setup<span className="text-volt">Forge</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-steel">
              O ProtonDB do sim racing brasileiro. Setups comprovados, votados
              pela comunidade e refinados por IA — em português.
            </p>
          </div>

          {[
            {
              title: "Produto",
              links: [
                { label: "Benefícios", href: "#beneficios" },
                { label: "Como funciona", href: "#como-funciona" },
                { label: "Coach IA", href: "#coach-ia" },
                { label: "Preços", href: "#precos" },
              ],
            },
            {
              title: "Comunidade",
              links: [
                { label: "Criar conta", href: "/cadastro" },
                { label: "Entrar", href: "/login" },
                { label: "FAQ", href: "#faq" },
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Termos de uso", href: "#" },
                { label: "Privacidade", href: "#" },
              ],
            },
          ].map((column) => (
            <nav key={column.title}>
              <p className="font-mono text-xs uppercase tracking-widest text-steel-dim">
                {column.title}
              </p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-steel transition-colors hover:text-volt"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 md:flex-row">
          <p className="font-mono text-xs text-steel-dim">
            © 2026 SetupForge — Feito no Brasil 🇧🇷
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel-dim">
            Não afiliado à iRacing.com Motorsport Simulations
          </p>
        </div>
      </div>
    </footer>
  );
}

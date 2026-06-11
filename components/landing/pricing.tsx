import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Grid Livre",
    price: "R$0",
    period: "pra sempre",
    description: "Pra quem quer parar de chutar setup hoje.",
    cta: "Criar conta grátis",
    highlighted: false,
    features: [
      "Acesso a todos os setups públicos",
      "Filtros por carro, pista e hardware",
      "Votar e comentar nos setups",
      "Publicar seus próprios setups",
      "3 análises do coach de IA por mês",
    ],
  },
  {
    name: "Pole Position",
    price: "R$24",
    period: "/mês",
    description: "Pra quem leva o campeonato a sério.",
    cta: "Assinar o Pro",
    highlighted: true,
    features: [
      "Tudo do Grid Livre",
      "Análises de IA ilimitadas",
      "Histórico completo das suas análises",
      "Filtros avançados e busca salva",
      "Badge Pro no perfil e nos comentários",
      "Prioridade na fila do coach",
    ],
  },
];

export function Pricing() {
  return (
    <section id="precos" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="05 — Preços"
        title={
          <>
            Menos que um mês
            <br />
            <span className="text-volt">de iRacing.</span>
          </>
        }
        description="Sem pegadinha: o plano grátis é grátis de verdade. O Pro existe pra quem quer a IA trabalhando sem limite."
        align="center"
      />

      <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={cn(
              "clip-corner relative flex flex-col border bg-carbon p-8",
              plan.highlighted
                ? "border-volt shadow-[0_0_60px_-20px] shadow-volt/30"
                : "border-line"
            )}
          >
            {plan.highlighted && (
              <span className="absolute -top-3.5 left-8 flex items-center gap-1.5 bg-volt px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-asphalt-deep">
                <Zap className="size-3" strokeWidth={3} />
                Mais rápido na pista
              </span>
            )}

            <h3 className="font-display text-2xl font-bold uppercase">
              {plan.name}
            </h3>
            <p className="mt-1 text-sm text-steel">{plan.description}</p>

            <p className="mt-6 flex items-baseline gap-1">
              <span className="font-mono text-5xl font-semibold tracking-tight text-paper">
                {plan.price}
              </span>
              <span className="font-mono text-sm text-steel-dim">
                {plan.period}
              </span>
            </p>

            <ul className="mt-7 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      plan.highlighted ? "text-volt" : "text-steel"
                    )}
                    strokeWidth={3}
                  />
                  <span className="text-paper/90">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/cadastro"
              className={cn(
                "mt-8 w-full",
                buttonVariants({
                  variant: plan.highlighted ? "solid" : "outline",
                  size: "md",
                })
              )}
            >
              {plan.cta}
            </Link>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center font-mono text-xs uppercase tracking-widest text-steel-dim">
        Cancela quando quiser. Sem multa, sem drama, sem ligação de retenção.
      </p>
    </section>
  );
}

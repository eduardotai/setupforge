import Link from "next/link";
import { Search, Download, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Busca carro + pista",
    description:
      "Vai correr de 296 GT3 em Interlagos? Filtra por carro, pista, seu nível e seu volante. Em segundos você vê os setups mais bem votados pra essa combinação.",
  },
  {
    number: "02",
    icon: Download,
    title: "Aplica o setup comprovado",
    description:
      "Cada setup mostra a volta validada, os ajustes e os comentários de quem já testou. Copia, aplica no sim e já sai do box com uma base que funciona.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Refina com o coach de IA",
    description:
      "O carro ainda tá saindo de frente na T1? Descreve a sensação ou cola a telemetria. A IA sugere até 3 ajustes finos, em português, um de cada vez.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative border-y border-line bg-asphalt-deep"
    >
      {/* faixa hazard no topo da seção */}
      <div className="hazard h-1.5 w-full opacity-70" aria-hidden />

      <div className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="02 — Como funciona"
          title={
            <>
              Do box pra pista
              <br />
              <span className="text-volt">em três passos.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* linha conectando os passos (desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-14 top-7 hidden h-px w-[calc(100%-2rem)] border-t border-dashed border-line-strong md:block"
                  aria-hidden
                />
              )}

              <div className="relative flex size-14 items-center justify-center border border-volt bg-asphalt">
                <step.icon className="size-6 text-volt" strokeWidth={2} />
              </div>

              <p className="mt-6 font-mono text-xs tracking-[0.3em] text-steel-dim">
                PASSO {step.number}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase">
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-steel">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Link
            href="/cadastro"
            className={cn(buttonVariants({ variant: "solid", size: "lg" }))}
          >
            Começar agora — é grátis
          </Link>
        </div>
      </div>
    </section>
  );
}

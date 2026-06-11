import { Timer, LifeBuoy, Bot, ChevronsUp } from "lucide-react";
import { SectionHeading } from "./section-heading";

const benefits = [
  {
    number: "01",
    icon: Timer,
    title: "Tempo comprovado ou não conta",
    description:
      "Todo setup publicado vem com a volta que ele fez, em qual pista e com qual hardware. Nada de setup milagroso sem prova — aqui o cronômetro é o juiz.",
  },
  {
    number: "02",
    icon: LifeBuoy,
    title: "Filtra pelo SEU volante",
    description:
      "Setup feito num direct drive de R$15 mil não serve pro seu Cammus C5. Busca por carro, pista, nível e hardware — e acha o que funciona na sua mesa.",
  },
  {
    number: "03",
    icon: Bot,
    title: "IA que fala português de boxes",
    description:
      "Cola tua telemetria ou descreve o que o carro tá fazendo. A IA devolve no máximo 3 ajustes práticos, explica o porquê e manda testar um de cada vez.",
  },
  {
    number: "04",
    icon: ChevronsUp,
    title: "A comunidade separa o joio",
    description:
      "Upvote no que funciona, downvote no placebo. Os setups que sobem no ranking são os que estão fazendo pilotos de verdade baixarem tempo.",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="01 — Benefícios"
        title={
          <>
            Menos achismo.
            <br />
            <span className="text-volt">Mais volta rápida.</span>
          </>
        }
        description="Você perde horas testando setup aleatório de fórum gringo. O SetupForge existe pra devolver esse tempo — na pista."
      />

      <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2">
        {benefits.map((benefit) => (
          <article
            key={benefit.number}
            className="group relative bg-carbon p-8 transition-colors hover:bg-carbon-raised md:p-10"
          >
            <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-line-strong transition-colors group-hover:text-volt/25">
              {benefit.number}
            </span>
            <span className="flex size-11 items-center justify-center bg-volt text-asphalt-deep">
              <benefit.icon className="size-5" strokeWidth={2.2} />
            </span>
            <h3 className="mt-6 max-w-xs font-display text-2xl font-bold uppercase leading-tight">
              {benefit.title}
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-steel">
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

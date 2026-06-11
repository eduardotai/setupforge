import { Plus } from "lucide-react";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    question: "Funciona só pra iRacing?",
    answer:
      "O foco do lançamento é iRacing, porque é onde a comunidade competitiva brasileira tá. Assetto Corsa Competizione e Le Mans Ultimate estão no radar pra logo depois.",
  },
  {
    question: "Preciso saber ler telemetria pra usar a IA?",
    answer:
      "Não. Você pode simplesmente descrever o que sente: \"o carro sai de traseira na saída de curva lenta\". A IA entende a linguagem de piloto e responde na mesma língua.",
  },
  {
    question: "Meu volante é básico (G29, Cammus C5). Vale a pena?",
    answer:
      "É exatamente pra você que o SetupForge existe. Todos os setups são marcados com o hardware usado, então você filtra pelo que funciona no seu equipamento — não no cockpit de R$30 mil do youtuber.",
  },
  {
    question: "Os tempos dos setups são confiáveis?",
    answer:
      "Cada setup publicado informa a volta feita, e a comunidade vota: quem testa e confirma dá upvote, quem não consegue reproduzir comenta e vota contra. Setup sem prova social afunda no ranking.",
  },
  {
    question: "Posso cancelar o Pro quando quiser?",
    answer:
      "Sim. O cancelamento é self-service, vale até o fim do período já pago e não tem multa. Volta pro plano grátis e seus setups continuam todos lá.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 pb-24">
      <SectionHeading eyebrow="06 — FAQ" title="Dúvidas de box" align="center" />

      <div className="mt-12 divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold uppercase tracking-wide [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus className="size-5 shrink-0 text-volt transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-steel">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

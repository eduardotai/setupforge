import { ChevronUp } from "lucide-react";
import { SectionHeading } from "./section-heading";

const testimonials = [
  {
    quote:
      "Caí de 1:34 pra 1:31 em Interlagos na primeira noite. Peguei o setup mais votado e apliquei dois ajustes que a IA sugeriu. Sem mistério, sem fórum gringo.",
    name: "Thiago M.",
    meta: "iRacing C 2.4k · Cammus C5",
    initials: "TM",
    helpful: 214,
  },
  {
    quote:
      "Finalmente um lugar que não assume que eu tenho um cockpit de R$30 mil. Filtrei por G29 e achei setup que funciona com o MEU equipamento.",
    name: "Camila R.",
    meta: "iRacing D 1.8k · Logitech G29",
    initials: "CR",
    helpful: 187,
  },
  {
    quote:
      "A IA me explicou em português por que eu travava roda na T1 do Velocitta. Três cliques de freio pra trás e resolveu. Meu engenheiro de pista de R$24.",
    name: "André S.",
    meta: "iRacing B 3.1k · Simagic Alpha",
    initials: "AS",
    helpful: 159,
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-line bg-asphalt-deep">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="04 — Quem já tá no grid"
          title={
            <>
              Pilotos reais.
              <br />
              <span className="text-volt">Tempos reais.</span>
            </>
          }
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col border border-line bg-carbon p-7 transition-colors hover:border-line-strong"
            >
              <blockquote className="flex-1 leading-relaxed text-paper/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex size-10 items-center justify-center bg-carbon-raised font-display font-bold text-volt">
                  {t.initials}
                </span>
                <div className="flex-1">
                  <p className="font-display font-semibold uppercase tracking-wide">
                    {t.name}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-steel-dim">
                    {t.meta}
                  </p>
                </div>
                <p
                  className="flex items-center gap-1 font-mono text-xs text-volt"
                  title="Pilotos que marcaram como útil"
                >
                  <ChevronUp className="size-3.5" strokeWidth={3} />
                  {t.helpful}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

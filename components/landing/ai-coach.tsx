import { Check } from "lucide-react";
import { SectionHeading } from "./section-heading";

const promises = [
  "No máximo 3 sugestões por análise — nada de muro de texto",
  "Explica o porquê de cada ajuste em português claro",
  "Uma mudança por vez, pra você sentir o efeito na pista",
  "Conhece o hardware acessível: Cammus, Logitech, Thrustmaster",
];

export function AiCoach() {
  return (
    <section id="coach-ia" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* ---- Copy ---- */}
        <div>
          <SectionHeading
            eyebrow="03 — Coach IA"
            title={
              <>
                Um engenheiro de pista
                <br />
                <span className="text-volt">no seu fone.</span>
              </>
            }
            description="Serviço de engenheiro de verdade custa caro e atende em inglês. O coach do SetupForge lê tua telemetria ou tua descrição e devolve ajuste prático — sem juridiquês de engenharia."
          />

          <ul className="mt-8 space-y-4">
            {promises.map((promise) => (
              <li key={promise} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-volt text-asphalt-deep">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="text-paper/90">{promise}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ---- Mock do chat ---- */}
        <div className="clip-corner grain relative border border-line bg-carbon p-6 md:p-8">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-steel">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-volt" />
            Análise #1.042 — Porsche 992 Cup @ Spa
          </p>

          {/* mensagem do piloto */}
          <div className="mt-6 ml-8 border border-line-strong bg-carbon-raised p-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-steel-dim">
              Você
            </p>
            <p className="mt-2 text-sm leading-relaxed text-paper/90">
              Tô perdendo a traseira na saída de Pouhon e travando roda na
              entrada da Bus Stop. Wheel é um Cammus C5, FFB em 80%.
            </p>
          </div>

          {/* resposta da IA */}
          <div className="mt-4 mr-8 border-l-2 border-volt bg-asphalt p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-volt">
              SetupForge IA
            </p>
            <p className="mt-2 text-sm leading-relaxed text-paper/90">
              Entendi: instabilidade na tração em curva longa + travamento na
              freada forte. Vamos por partes:
            </p>
            <ol className="mt-3 space-y-2 text-sm leading-relaxed text-paper/90">
              <li>
                <span className="font-mono text-volt">1.</span> Sobe 1 clique a
                asa traseira — Pouhon é flat com carga, você ganha estabilidade
                e perde quase nada de reta.
              </li>
              <li>
                <span className="font-mono text-volt">2.</span> Move o balanço
                de freio 1% pra trás (54 → 53). Trava menos a dianteira na Bus
                Stop.
              </li>
              <li>
                <span className="font-mono text-volt">3.</span> Só depois mexe
                no diff: power 2 cliques pra baixo se ainda escapar.
              </li>
            </ol>
            <p className="mt-3 border-t border-line pt-3 text-sm text-steel">
              <span className="font-mono text-[11px] uppercase tracking-widest text-steel-dim">
                Próximo passo:{" "}
              </span>
              testa só o item 1 por 5 voltas e me conta o tempo no S2.
            </p>
          </div>

          <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-widest text-steel-dim">
            3 análises grátis por mês · ilimitado no Pro
          </p>
        </div>
      </div>
    </section>
  );
}

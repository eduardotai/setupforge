import Link from "next/link";
import { ArrowDown, ChevronUp, MessageSquare } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* fundo: grade de telemetria com fade radial */}
      <div
        className="bg-telemetry absolute inset-0 opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 70% 30%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 70% 30%, black 30%, transparent 75%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-24">
        {/* ---- Copy ---- */}
        <div>
          <p
            className="animate-rise flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-volt"
            style={{ "--delay": "0s" } as React.CSSProperties}
          >
            <span className="animate-pulse-dot size-2 rounded-full bg-volt" />
            Grid aberto — beta brasileiro
          </p>

          <h1
            className="animate-rise mt-6 font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight md:text-8xl"
            style={{ "--delay": "0.08s" } as React.CSSProperties}
          >
            Para de
            <br />
            chutar setup.
            <br />
            <span className="text-volt">Anda na frente.</span>
          </h1>

          <p
            className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-steel"
            style={{ "--delay": "0.16s" } as React.CSSProperties}
          >
            O ProtonDB do sim racing brasileiro: setups com tempo comprovado,
            filtrados pelo seu volante — de Cammus C5 a Simagic — e um coach de
            IA que explica em português o que mudar e por quê.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ "--delay": "0.24s" } as React.CSSProperties}
          >
            <Link
              href="/cadastro"
              className={cn(buttonVariants({ variant: "solid", size: "lg" }))}
            >
              Explorar setups grátis
            </Link>
            <a
              href="#como-funciona"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <ArrowDown className="size-4" />
              Como funciona
            </a>
          </div>

          <p
            className="animate-rise mt-8 font-mono text-xs uppercase tracking-widest text-steel-dim"
            style={{ "--delay": "0.32s" } as React.CSSProperties}
          >
            1.247 voltas validadas · 380 setups públicos · iRacing primeiro,
            ACC em breve
          </p>
        </div>

        {/* ---- Card de setup (mock) ---- */}
        <div
          className="animate-rise relative"
          style={{ "--delay": "0.2s" } as React.CSSProperties}
        >
          {/* chip flutuante */}
          <div className="absolute -top-5 right-4 z-10 -rotate-3 bg-volt px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-asphalt-deep shadow-lg shadow-volt/20">
            -1.2s no S2 ▼
          </div>

          <article className="clip-corner grain relative border border-line bg-carbon p-6 md:p-8">
            {/* header */}
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-steel">
                <span className="animate-pulse-dot size-1.5 rounded-full bg-volt" />
                Setup #0381 — Tempo validado
              </p>
              <p className="flex items-center gap-1 font-mono text-sm text-volt">
                <ChevronUp className="size-4" strokeWidth={3} />
                128
              </p>
            </div>

            {/* carro / pista */}
            <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-none">
              Ferrari 296 GT3
            </h2>
            <p className="mt-1 font-mono text-sm uppercase tracking-widest text-steel">
              Interlagos — GP
            </p>

            {/* melhor volta */}
            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-steel-dim">
                Melhor volta
              </p>
              <p className="font-mono text-5xl font-semibold tracking-tight text-volt md:text-6xl">
                1:31.847
              </p>
            </div>

            {/* setores */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "S1", time: "28.412", width: "82%", delay: "0.5s" },
                { label: "S2", time: "35.120", width: "96%", delay: "0.65s" },
                { label: "S3", time: "28.315", width: "78%", delay: "0.8s" },
              ].map((sector) => (
                <div key={sector.label}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[11px] text-steel-dim">
                      {sector.label}
                    </span>
                    <span className="font-mono text-xs text-paper">
                      {sector.time}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 bg-line">
                    <div
                      className="animate-sector h-full bg-volt"
                      style={
                        {
                          width: sector.width,
                          "--delay": sector.delay,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* meta */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {["Cammus C5", "Intermediário", "Combustível: corrida"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="border border-line-strong px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-steel"
                  >
                    {tag}
                  </span>
                )
              )}
              <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-steel-dim">
                <MessageSquare className="size-3.5" />
                23
              </span>
            </div>

            {/* sugestão da IA */}
            <div className="mt-6 border-l-2 border-volt bg-asphalt p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-volt">
                Coach IA
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/90">
                Saindo de traseira na Junção? Tira 2 cliques de asa e sobe 0.2
                psi nos pneus traseiros. Testa um stint antes de mexer no
                diferencial.
                <span className="animate-caret ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 bg-volt" />
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

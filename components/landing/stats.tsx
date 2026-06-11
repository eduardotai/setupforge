const stats = [
  { value: "380+", label: "setups públicos no grid" },
  { value: "1.2k", label: "pilotos cadastrados" },
  { value: "-1.2s", label: "ganho médio relatado" },
  { value: "92%", label: "recomendam pra outro piloto" },
];

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid grid-cols-2 border border-line bg-carbon lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={
              "p-8 " +
              (i > 0 ? "border-l border-line " : "") +
              (i >= 2 ? "max-lg:border-t max-lg:border-line " : "") +
              (i === 2 ? "max-lg:border-l-0 " : "")
            }
          >
            <p className="font-mono text-4xl font-semibold tracking-tight text-volt md:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-steel">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

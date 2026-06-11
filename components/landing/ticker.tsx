const items = [
  "Interlagos GP",
  "Spa-Francorchamps",
  "Monza",
  "Nürburgring GP",
  "Porsche 992 Cup",
  "Ferrari 296 GT3",
  "BMW M4 GT3",
  "Fórmula Vee",
  "Stock Car Pro",
  "Cammus C5",
  "Logitech G29",
  "Simagic Alpha",
  "Thrustmaster T300",
];

function TickerRow(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="flex shrink-0 items-center" {...props}>
      {items.map((item) => (
        <span
          key={item}
          className="flex items-center font-mono text-xs uppercase tracking-[0.25em] text-steel"
        >
          <span className="px-6">{item}</span>
          <span className="text-volt">◆</span>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="overflow-hidden border-y border-line bg-asphalt-deep py-3.5">
      <div className="animate-marquee flex w-max">
        <TickerRow />
        <TickerRow aria-hidden />
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-volt">
        {"// "}
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-paper md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-steel">{description}</p>
      )}
    </div>
  );
}

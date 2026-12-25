import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCenter ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D5D5D5]">
          {eyebrow}
        </p>
      )}
      <Heading className="font-[family-name:var(--font-sora)] text-[26px] sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.12] text-white break-words">
        {title}
      </Heading>
      {description && (
        <p className="text-sm sm:text-base text-[#A6A6A6] leading-relaxed max-w-xl">
          {description}
        </p>
      )}
    </div>
  );
}

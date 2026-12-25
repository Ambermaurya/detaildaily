import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export function BrandLogo({ className, showSubtitle = true }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex flex-col leading-none select-none focus:outline-none",
        className
      )}
      aria-label="DetailDaily Home"
    >
      <span
        className="text-[28px] sm:text-[31px] text-white tracking-wide transition-opacity duration-200 group-hover:opacity-85"
        style={{ fontFamily: "var(--font-script)" }}
      >
        DetailDaily
      </span>
      {showSubtitle && (
        <span className="mt-0.5 text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-[#A6A6A6] font-medium pl-0.5">
          Automotive Detailing
        </span>
      )}
    </Link>
  );
}

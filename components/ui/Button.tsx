import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[#FFFFFF] text-[#080808] hover:bg-[#D5D5D5] border border-transparent font-semibold",
  secondary:
    "bg-[#191919] text-[#FFFFFF] hover:bg-[#202020] border border-[#2A2A2A] font-medium",
  outline:
    "bg-transparent text-[#FFFFFF] hover:bg-[#191919] border border-[#2A2A2A] hover:border-[#D5D5D5]/50 font-medium",
  ghost:
    "bg-transparent text-[#D5D5D5] hover:text-[#FFFFFF] border border-transparent font-medium",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "min-h-9 px-4 py-2 text-[11px] tracking-[0.08em]",
  md: "min-h-11 px-5 py-2.5 text-xs tracking-[0.08em]",
  lg: "min-h-12 sm:min-h-13 px-6 sm:px-7 py-3 text-xs tracking-[0.1em]",
};

interface SharedProps {
  variant?: Variant;
  size?: Size;
  uppercase?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  uppercase = true,
  className,
  children,
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[6px] text-center transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed sm:whitespace-nowrap",
        uppercase && "uppercase",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  uppercase = true,
  className,
  children,
  ...props
}: SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  }) {
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-[6px] text-center transition-colors duration-200 sm:whitespace-nowrap",
          uppercase && "uppercase",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[6px] text-center transition-colors duration-200 sm:whitespace-nowrap",
        uppercase && "uppercase",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

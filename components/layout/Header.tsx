"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import type { ServiceItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface HeaderProps {
  services: ServiceItem[];
}

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/gallery", label: "GALLERY" },
  { href: "/reviews", label: "REVIEWS" },
  { href: "/blog", label: "BLOG" },
];

export function Header({ services }: HeaderProps) {
  const pathname = usePathname();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  // Hide public header inside admin console
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const isServicesActive = pathname.startsWith("/services");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300 border-b",
        scrolled
          ? "bg-[#080808]/92 backdrop-blur-xl border-[#2A2A2A] shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-[#080808]/85 backdrop-blur-md border-[#181818]"
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Logo */}
        <BrandLogo />

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8"
        >
          <Link
            href="/"
            className={cn(
              "text-xs font-medium tracking-[0.12em] transition-colors py-2 relative",
              pathname === "/"
                ? "text-white"
                : "text-[#A6A6A6] hover:text-white"
            )}
          >
            HOME
            {pathname === "/" && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
            )}
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpenPath(pathname)}
            onMouseLeave={() => setServicesOpenPath(null)}
          >
            <button
              type="button"
              onClick={() =>
                setServicesOpenPath((prev) =>
                  prev === pathname ? null : pathname
                )
              }
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] transition-colors py-2 relative cursor-pointer",
                isServicesActive
                  ? "text-white"
                  : "text-[#A6A6A6] hover:text-white"
              )}
            >
              SERVICES
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  servicesOpen && "rotate-180"
                )}
              />
              {isServicesActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
              )}
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-64"
              >
                <div className="rounded-[6px] border border-[#2A2A2A] bg-[#111111] p-2 shadow-2xl">
                  <Link
                    href="/services"
                    role="menuitem"
                    className="block rounded-[4px] px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#191919] border-b border-[#2A2A2A] mb-1 pb-2.5"
                  >
                    All Services
                  </Link>
                  <div className="flex flex-col gap-0.5">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        role="menuitem"
                        className={cn(
                          "block rounded-[4px] px-3 py-2 text-xs transition-colors",
                          pathname === `/services/${service.slug}`
                            ? "bg-[#191919] text-white font-medium"
                            : "text-[#A6A6A6] hover:bg-[#191919] hover:text-white"
                        )}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.slice(1).map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-xs font-medium tracking-[0.12em] transition-colors py-2 relative",
                  isActive ? "text-white" : "text-[#A6A6A6] hover:text-white"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <ButtonLink
            href="/request-a-quote"
            variant="primary"
            size="md"
            className="hidden sm:inline-flex"
          >
            GET A QUOTE
          </ButtonLink>

          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#2A2A2A] bg-[#111111] text-white hover:bg-[#191919] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#2A2A2A] bg-[#080808]/95 backdrop-blur-xl px-5 py-6 max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <Link
              href="/"
              className={cn(
                "px-3 py-3 text-xs font-medium tracking-[0.14em] rounded-[6px]",
                pathname === "/"
                  ? "bg-[#191919] text-white"
                  : "text-[#A6A6A6] hover:text-white"
              )}
            >
              HOME
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={cn(
                  "flex w-full items-center justify-between px-3 py-3 text-xs font-medium tracking-[0.14em] rounded-[6px] cursor-pointer",
                  isServicesActive
                    ? "bg-[#191919] text-white"
                    : "text-[#A6A6A6] hover:text-white"
                )}
              >
                SERVICES
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    mobileServicesOpen && "rotate-180"
                  )}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 ml-3 border-l border-[#2A2A2A] pl-3 flex flex-col gap-1">
                  <Link
                    href="/services"
                    className="py-2 text-xs font-medium text-white"
                  >
                    All Services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="py-2 text-xs text-[#A6A6A6] hover:text-white"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-3 text-xs font-medium tracking-[0.14em] rounded-[6px]",
                  pathname.startsWith(item.href)
                    ? "bg-[#191919] text-white"
                    : "text-[#A6A6A6] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className={cn(
                "px-3 py-3 text-xs font-medium tracking-[0.14em] rounded-[6px]",
                pathname.startsWith("/contact")
                  ? "bg-[#191919] text-white"
                  : "text-[#A6A6A6] hover:text-white"
              )}
            >
              CONTACT
            </Link>

            <div className="pt-4 mt-2 border-t border-[#2A2A2A]">
              <ButtonLink
                href="/request-a-quote"
                variant="primary"
                size="lg"
                className="w-full"
              >
                GET A QUOTE
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

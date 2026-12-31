"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { primaryNav, headerCta } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close transient menus when the route changes, without an effect.
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileOpen) setMobileOpen(false);
    if (openSub !== null) setOpenSub(null);
  }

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

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  // Pages whose hero artwork starts at the very top — keep the header transparent over them.
  const overlaysHero = pathname === "/" || pathname === "/contact" || pathname === "/about";
  const solidHeader = scrolled || mobileOpen || !overlaysHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solidHeader ? "border-b border-line bg-white/95 shadow-sm" : "bg-transparent",
      )}
    >
      <div className="flex h-[68px] items-center justify-between gap-6 px-5 sm:px-24 lg:px-28">
        <Link href="/" aria-label="Positronics Innovation — Home" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {primaryNav.map((item) => {
            const active = isActive(item.href);
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3.5 py-2 text-[14px] font-medium transition-colors",
                    active ? "text-green" : "text-navy hover:text-green",
                  )}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-[14px] font-medium transition-colors",
                    active ? "text-green" : "text-navy hover:text-green",
                  )}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden />
                </Link>
                <div className="invisible absolute top-full left-0 w-72 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-line bg-white p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex flex-col rounded-lg px-3.5 py-2.5 transition-colors hover:bg-green-light"
                      >
                        <span className="text-[13.5px] font-semibold text-navy">{child.label}</span>
                        {child.description && (
                          <span className="mt-0.5 text-[12px] text-muted">{child.description}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden xl:block">
            <Button href={headerCta.href} icon={<ArrowRight className="size-4" />}>
              {headerCta.label}
            </Button>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-md border border-line text-navy xl:hidden"
          >
            {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto border-t border-line bg-white xl:hidden">
          <div className="px-5 py-5 sm:px-24 lg:px-28">
            <nav aria-label="Mobile" className="flex flex-col">
              {primaryNav.map((item) => (
                <div key={item.label} className="border-b border-line/70">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={cn(
                        "flex-1 py-3.5 text-[15px] font-semibold",
                        isActive(item.href) ? "text-green" : "text-navy",
                      )}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={openSub === item.label}
                        onClick={() => setOpenSub((s) => (s === item.label ? null : item.label))}
                        className="grid size-9 place-items-center rounded-md text-navy"
                      >
                        <ChevronDown
                          className={cn("size-4 transition-transform", openSub === item.label && "rotate-180")}
                          aria-hidden
                        />
                      </button>
                    )}
                  </div>
                  {item.children && openSub === item.label && (
                    <div className="pb-3 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-md px-3 py-2 text-[13.5px] font-medium text-muted hover:bg-green-light hover:text-navy"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <Button href={headerCta.href} size="lg" className="mt-6 w-full" icon={<ArrowRight className="size-4" />}>
              {headerCta.label}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site, telHref } from "@/content/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { BrochureButton } from "@/components/forms/brochure-button";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // 라우트 변경 시 시트 닫기
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = sheetRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && sheetRef.current) {
        const f = sheetRef.current.querySelectorAll<HTMLElement>("a,button");
        const firstEl = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow supports-[backdrop-filter]:bg-white/85",
        scrolled && "shadow-header",
      )}
    >
      <a
        href="#main"
        className="sr-only z-50 rounded-button bg-brand-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        {site.header.skipToContent}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-site items-center justify-between gap-4 px-5 lg:h-20 lg:px-10">
        <Link href="/" aria-label={site.header.homeLabel} className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <nav aria-label={site.header.mainNav} className="hidden lg:block">
          <ul className="flex items-center xl:gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-button px-2.5 py-2 text-[0.9375rem] font-semibold whitespace-nowrap text-ink-700 transition-colors hover:text-brand-600 xl:px-3 xl:text-body",
                    isActive(item.href) && "text-brand-600",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref(site.contact.build.phone)}
            data-location="header"
            className="hidden items-center gap-1.5 rounded-button px-2 py-2 font-bold whitespace-nowrap text-ink-900 tabular hover:text-brand-600 2xl:inline-flex"
          >
            <Phone aria-hidden="true" size={18} className="text-brand-500" />
            <span className="sr-only">{site.header.phoneLabel} </span>
            {site.contact.build.phone}
          </a>
          <BrochureButton
            location="header"
            variant="ghost"
            size="sm"
            className="hidden xl:inline-flex"
            label={site.header.brochureLabel}
          />
          <ButtonLink
            href={site.primaryCta.href}
            size="sm"
            className="hidden sm:inline-flex"
            track={{ location: "header", label: site.primaryCta.track }}
          >
            {site.primaryCta.label}
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-button text-ink-900 hover:bg-surface-muted lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? site.header.menuClose : site.header.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* 모바일 시트 메뉴 */}
      <div
        id="mobile-menu"
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={site.header.sheet}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-white px-5 pt-4 pb-28 lg:hidden"
      >
        <nav aria-label={site.header.mobileNav}>
          <ul className="divide-y divide-ink-200">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "block py-4 text-h3 font-bold text-ink-900",
                    isActive(item.href) && "text-brand-600",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <ButtonLink
            href={site.primaryCta.href}
            size="lg"
            track={{ location: "mobile_menu", label: site.primaryCta.track }}
            onClick={() => setOpen(false)}
          >
            {site.primaryCta.label}
          </ButtonLink>
          <BrochureButton
            location="mobile_menu"
            variant="secondary"
            size="lg"
            label={site.header.brochureLabel}
          />
          <a
            href={telHref(site.contact.build.phone)}
            data-location="mobile_menu"
            className="mt-2 flex items-center justify-center gap-2 py-3 text-body-lg font-bold text-ink-900 tabular"
          >
            <Phone aria-hidden="true" size={20} className="text-brand-500" />
            {site.header.phoneLabel} {site.contact.build.phone}
          </a>
        </div>
      </div>
    </header>
  );
}

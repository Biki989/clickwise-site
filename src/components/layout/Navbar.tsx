"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/Button";
import { ChevronDownIcon } from "@/components/ui/PixelGraphics";
import { SITE_CONFIG } from "@/lib/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

const NAV_ITEMS = [
  { label: "Work", href: "#work", hasChevron: false },
  { label: "Services", href: "#services", hasChevron: true },
  { label: "Process", href: "#process", hasChevron: false },
  { label: "About", href: "#why-clickwise", hasChevron: false },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  // Entrance coordination with Hero timeline at 0.00s
  useEffect(() => {
    const el = headerRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: -12,
        opacity: 0,
        duration: 0.45,
        ease: MOTION.ease.standard,
        clearProps: "transform,opacity",
      });
    }, headerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  // Accessible mobile menu keyboard/scroll lock + focus management
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="relative z-40 w-full bg-[#FDF3A2] pt-5 pb-3 sm:pt-7 sm:pb-4"
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Brand wordmark */}
          <a
            href="#top"
            className="font-display text-[22px] sm:text-[25px] font-bold tracking-[-0.04em] text-[#080808] leading-none"
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Desktop navigation matching reference */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-10"
          >
            <ul className="flex items-center gap-6 lg:gap-9">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="nav-link-cw font-sans-cw text-[15px] font-bold tracking-[-0.01em] text-[#080808]"
                  >
                    <span>{item.label}</span>
                    {item.hasChevron && (
                      <ChevronDownIcon className="h-2.5 w-3 translate-y-[1px]" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <Button
              href={SITE_CONFIG.contactHref}
              onClick={(e) => handleNavClick(e, SITE_CONFIG.contactHref)}
              variant="outline"
              className="ml-2"
            >
              {SITE_CONFIG.navCtaLabel}
            </Button>
          </nav>

          {/* Mobile 3-bar hamburger control matching reference */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center md:hidden cursor-pointer text-[#080808]"
          >
            <span className="flex w-7 flex-col gap-[6px]" aria-hidden="true">
              <span className="block h-[2.5px] w-full bg-[#080808]" />
              <span className="block h-[2.5px] w-full bg-[#080808]" />
              <span className="block h-[2.5px] w-full bg-[#080808]" />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile full-screen drawer using exact Clickwise typography & solid palette */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FDF3A2] px-6 pt-5 pb-10 md:hidden"
        >
          <div className="flex items-center justify-between">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="font-display text-[22px] font-bold tracking-[-0.04em] text-[#080808]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border-[1.5px] border-[#080808] bg-[#FFFFFF] text-[#080808] font-bold text-xl cursor-pointer"
            >
              ×
            </button>
          </div>

          <nav aria-label="Mobile sections" className="my-auto">
            <ul className="flex flex-col gap-5">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="font-display inline-flex items-center gap-3 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-[#080808] active:text-[#0600FE]"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#080808] pt-6">
            <Button
              href={SITE_CONFIG.contactHref}
              onClick={(e) => handleNavClick(e, SITE_CONFIG.contactHref)}
              variant="blue"
              magnetic={false}
              className="w-full"
            >
              {SITE_CONFIG.contactCtaLabel}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

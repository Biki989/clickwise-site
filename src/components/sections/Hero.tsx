"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/Button";
import { PixelCursor } from "@/components/animations/PixelCursor";
import {
  ArrowDownIcon,
  BlueSquiggleSvg,
  CurvedUnderlineSvg,
  SparkRays,
} from "@/components/ui/PixelGraphics";
import { SITE_CONFIG } from "@/lib/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BREAKPOINTS, MOTION } from "@/lib/animations";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopUnderlineRef = useRef<SVGPathElement | null>(null);
  const mobileUnderlineRef = useRef<SVGPathElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop coordinated 1.5s entrance timeline matching Section 6
    mm.add(BREAKPOINTS.desktopMin, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MOTION.ease.text } });

        const underline = desktopUnderlineRef.current;
        if (underline) {
          const len = underline.getTotalLength();
          gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
        }

        tl.from(
          "[data-hero-line-1]",
          { yPercent: 105, duration: 0.55, clearProps: "transform" },
          0.1
        )
          .from(
            "[data-hero-line-2]",
            { yPercent: 105, duration: 0.55, clearProps: "transform" },
            0.25
          )
          .from(
            "[data-hero-line-3]",
            { yPercent: 105, duration: 0.55, clearProps: "transform" },
            0.4
          );

        if (underline) {
          tl.to(
            underline,
            { strokeDashoffset: 0, duration: 0.48, ease: MOTION.ease.text },
            0.6
          );
        }

        tl.from(
          "[data-hero-pink-dot]",
          {
            scale: 0,
            duration: 0.35,
            ease: MOTION.ease.playful,
            clearProps: "transform",
          },
          0.75
        )
          .from(
            "[data-hero-cursor-desktop]",
            {
              x: 48,
              y: 36,
              opacity: 0,
              scale: 0.85,
              duration: 0.52,
              ease: MOTION.ease.playful,
              clearProps: "transform,opacity",
            },
            0.85
          )
          .from(
            "[data-hero-copy]",
            {
              y: 16,
              opacity: 0,
              duration: 0.45,
              ease: MOTION.ease.standard,
              clearProps: "transform,opacity",
            },
            1.0
          )
          .from(
            "[data-hero-cta-desktop]",
            {
              y: 14,
              opacity: 0,
              duration: 0.42,
              ease: MOTION.ease.playful,
              clearProps: "transform,opacity",
            },
            1.1
          )
          .from(
            "[data-hero-bottom]",
            {
              opacity: 0,
              y: 8,
              duration: 0.38,
              ease: MOTION.ease.standard,
              clearProps: "transform,opacity",
            },
            1.25
          );
      }, section);

      return () => ctx.revert();
    });

    // Mobile lightweight entrance timeline matching Image 3
    mm.add(BREAKPOINTS.mobileMax, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MOTION.ease.text } });

        const underline = mobileUnderlineRef.current;
        if (underline) {
          const len = underline.getTotalLength();
          gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
        }

        tl.from(
          "[data-mob-badge]",
          { y: 12, opacity: 0, duration: 0.38, clearProps: "transform,opacity" },
          0.08
        )
          .from(
            "[data-mob-line-1]",
            { yPercent: 105, duration: 0.48, clearProps: "transform" },
            0.14
          )
          .from(
            "[data-mob-line-2]",
            { yPercent: 105, duration: 0.48, clearProps: "transform" },
            0.28
          )
          .from(
            "[data-mob-line-3]",
            { yPercent: 105, duration: 0.5, clearProps: "transform" },
            0.42
          );

        if (underline) {
          tl.to(
            underline,
            { strokeDashoffset: 0, duration: 0.45, ease: MOTION.ease.text },
            0.58
          );
        }

        tl.from(
          "[data-mob-rays-blue]",
          {
            scale: 0.65,
            opacity: 0,
            duration: 0.36,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.72
        )
          .from(
            "[data-hero-cursor-mobile]",
            {
              y: 22,
              opacity: 0,
              duration: 0.45,
              ease: MOTION.ease.playful,
              clearProps: "transform,opacity",
            },
            0.84
          )
          .from(
            "[data-mob-copy]",
            { y: 14, opacity: 0, duration: 0.4, clearProps: "transform,opacity" },
            0.96
          )
          .from(
            "[data-mob-cta]",
            {
              y: 12,
              opacity: 0,
              duration: 0.4,
              ease: MOTION.ease.playful,
              clearProps: "transform,opacity",
            },
            1.08
          )
          .from(
            "[data-mob-bottom]",
            { opacity: 0, duration: 0.38, clearProps: "opacity" },
            1.2
          );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [prefersReduced]);

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const workEl = document.querySelector("#work");
    if (workEl) {
      e.preventDefault();
      workEl.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#FDF3A2]"
    >
      {/* ===================== DESKTOP HERO (>= 768px) ===================== */}
      <div className="mx-auto hidden max-w-[1360px] px-8 pt-6 pb-8 md:block lg:px-14 lg:pt-8 lg:pb-10">
        <div className="relative">
          <h1 className="font-display relative w-fit max-w-full font-bold tracking-[-0.028em] leading-[0.95] text-[clamp(4.2rem,9.1vw,8.1rem)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line-1 className="block text-[#080808]">
                We make the
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.14em]">
              <span data-hero-line-2 className="relative inline-block text-[#0600FE]">
                internet
                <CurvedUnderlineSvg
                  strokeRef={desktopUnderlineRef}
                  className="pointer-events-none absolute -bottom-[0.06em] left-0 h-[0.13em] w-[101%]"
                />
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.12em]">
              <span
                data-hero-line-3
                className="relative inline-flex items-baseline text-[#080808]"
              >
                <span>less boring</span>
                <span
                  data-hero-pink-dot
                  aria-hidden="true"
                  className="ml-[0.04em] inline-block h-[0.17em] w-[0.17em] bg-[#FC1B91]"
                />
              </span>
            </span>

            {/* Giant tilted electric-blue pixel cursor anchored cleanly beside pink square across all desktop widths */}
            <span className="pointer-events-none absolute left-[87%] top-[27%] z-20 block w-[clamp(145px,18.2vw,245px)]">
              <PixelCursor variant="desktop" containerRef={sectionRef} />
            </span>
          </h1>
        </div>

        {/* Supporting copy & Start a project CTA */}
        <div className="mt-7 grid grid-cols-12 items-center gap-6 lg:mt-9">
          <div
            data-hero-copy
            className="col-span-7 border-l-[1.5px] border-[#080808] pl-4 lg:pl-5"
          >
            <p className="font-sans-cw text-[16px] lg:text-[19px] font-medium leading-[1.42] tracking-[-0.01em] text-[#080808]">
              Independent web design &amp; development studio.
              <br />
              We build websites, online stores and digital experiences.
            </p>
          </div>

          <div
            data-hero-cta-desktop
            className="col-span-5 flex justify-start pl-0 lg:pl-2"
          >
            <Button href={SITE_CONFIG.contactHref} variant="pink">
              {SITE_CONFIG.contactCtaLabel}
            </Button>
          </div>
        </div>

        {/* Bottom hairline divider & scroll anchor */}
        <div
          data-hero-bottom
          className="mt-9 border-t-[1.25px] border-[#080808] pt-4 lg:mt-11"
        >
          <a
            href="#work"
            onClick={scrollToWork}
            className="font-sans-cw group inline-flex items-center gap-2 text-[14px] font-bold tracking-[-0.01em] text-[#080808] transition-colors hover:text-[#0600FE]"
          >
            <span>Scroll to explore our work</span>
            <ArrowDownIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* ===================== MOBILE HERO (< 768px) ===================== */}
      <div className="relative overflow-hidden px-5 pt-4 pb-8 md:hidden">
        {/* Outlined studio tag */}
        <div
          data-mob-badge
          className="inline-block border-[1.25px] border-[#080808] px-3 py-1.5"
        >
          <span className="font-sans-cw block text-[11px] font-bold uppercase tracking-[0.14em] text-[#080808]">
            WEB, APP &amp; AI STUDIO
          </span>
        </div>

        {/* Headline + Blue spark rays */}
        <div className="relative mt-6">
          <div
            data-mob-rays-blue
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-5 w-14 h-12"
          >
            <SparkRays color="#0600FE" className="h-full w-full" />
          </div>

          <h1 className="font-display font-bold tracking-[-0.025em] leading-[1.03] text-[clamp(2.75rem,13vw,3.75rem)] text-[#080808]">
            <span className="block overflow-hidden">
              <span data-mob-line-1 className="block">
                We make
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.12em]">
              <span data-mob-line-2 className="relative inline-block">
                <span>the </span>
                <span className="relative inline-block">
                  internet
                  <CurvedUnderlineSvg
                    strokeRef={mobileUnderlineRef}
                    className="pointer-events-none absolute -bottom-[0.07em] left-0 h-[0.13em] w-[102%]"
                  />
                </span>
              </span>
            </span>

            <span className="mt-1 block overflow-hidden py-1">
              <span
                data-mob-line-3
                className="cw-mobile-pink-bar inline-block text-[#080808]"
              >
                less boring.
              </span>
            </span>
          </h1>
        </div>

        {/* Supporting copy */}
        <div
          data-mob-copy
          className="mt-7 max-w-[74%] border-l-[1.5px] border-[#080808] pl-3.5"
        >
          <p className="font-sans-cw text-[15px] font-medium leading-[1.45] text-[#080808]">
            Websites, web apps, e-commerce and AI products — designed and built
            to grow modern businesses.
          </p>
        </div>

        {/* CTA + White pixel cursor on right */}
        <div className="relative mt-7 flex items-start justify-between">
          <div data-mob-cta className="z-10">
            <Button href={SITE_CONFIG.contactHref} variant="blue" magnetic={false}>
              {SITE_CONFIG.contactCtaLabel}
            </Button>
          </div>

          <div className="-mt-10 mr-1 w-[88px] shrink-0">
            <PixelCursor variant="mobile" />
          </div>
        </div>

        {/* Bottom scroll anchor + right electric-blue squiggle */}
        <div
          data-mob-bottom
          className="relative mt-16 flex items-end justify-between pt-6 pb-2"
        >
          <a
            href="#work"
            onClick={scrollToWork}
            className="font-sans-cw relative z-10 inline-flex flex-col items-start gap-1.5 text-[14px] font-bold leading-[1.2] text-[#080808]"
          >
            <span>
              Scroll to
              <br />
              see our work
            </span>
            <ArrowDownIcon className="h-4 w-4" />
          </a>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-20 w-[265px] h-[205px]"
          >
            <BlueSquiggleSvg className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

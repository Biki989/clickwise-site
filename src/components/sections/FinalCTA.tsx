"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { CtaPixelArrowSvg, SparkRays } from "@/components/ui/PixelGraphics";
import { SITE_CONFIG } from "@/lib/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(
        "[data-cta-headline]",
        {
          yPercent: 95,
          duration: MOTION.duration.text,
          ease: MOTION.ease.text,
          clearProps: "transform",
        },
        0
      )
        .from(
          "[data-cta-sub]",
          {
            y: 16,
            opacity: 0,
            duration: 0.45,
            ease: MOTION.ease.standard,
            clearProps: "transform,opacity",
          },
          0.14
        )
        .from(
          arrowRef.current,
          {
            x: -16,
            y: 16,
            opacity: 0,
            duration: 0.5,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.16
        )
        .from(
          "[data-cta-btn-wrap]",
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.2
        )
        .from(
          "[data-cta-rays]",
          {
            scale: 0.55,
            opacity: 0,
            duration: 0.4,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.28
        );
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  const nudgeArrowTowardCta = (active: boolean) => {
    if (prefersReduced || !arrowRef.current) return;
    gsap.to(arrowRef.current, {
      x: active ? 6 : 0,
      y: active ? -6 : 0,
      duration: MOTION.duration.hover,
      ease: MOTION.ease.playful,
      overwrite: "auto",
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#FDF3A2]"
    >
      {/* Asymmetric organic polygonal top transition matching body_cta.png */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1000 34"
          preserveAspectRatio="none"
          className="block h-[26px] w-full sm:h-[34px]"
        >
          <polygon
            points="0,20 110,20 220,27 360,21 510,13 710,4 880,17 1000,2 1000,34 0,34"
            fill="#0600FE"
          />
        </svg>
      </div>

      <div className="bg-[#0600FE] pt-10 pb-14 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            {/* Left group: Pixel arrow + Headline + Support copy */}
            <div className="flex items-start gap-5 sm:gap-8">
              <div
                ref={arrowRef}
                className="mt-1 w-[56px] shrink-0 sm:w-[76px]"
              >
                <CtaPixelArrowSvg className="h-auto w-full" />
              </div>

              <div>
                <div className="overflow-hidden pb-1">
                  <h2
                    data-cta-headline
                    className="font-display text-[clamp(2.65rem,6vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.025em] text-[#FDF3A2]"
                  >
                    Got an idea?
                  </h2>
                </div>
                <p
                  data-cta-sub
                  className="font-sans-cw mt-2 text-[16px] sm:text-[19px] font-medium leading-[1.35] text-[#FFFFFF]"
                >
                  Let&rsquo;s turn it into a digital product people love.
                </p>
              </div>
            </div>

            {/* Right group: Start a project button + Pink click marks */}
            <div
              data-cta-btn-wrap
              className="relative self-start md:self-center"
              onMouseEnter={() => nudgeArrowTowardCta(true)}
              onMouseLeave={() => nudgeArrowTowardCta(false)}
            >
              <div
                data-cta-rays
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 -right-7 w-14 h-12"
              >
                <SparkRays color="#FC1B91" className="h-full w-full" />
              </div>

              <Button
                href={SITE_CONFIG.contactHref}
                variant="yellow"
                ariaLabel={
                  SITE_CONFIG.externalProjectTargetConfigured
                    ? "Start a project"
                    : "Start a project (contact destination configurable in src/lib/config.ts)"
                }
              >
                {SITE_CONFIG.contactCtaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckSquareIcon,
  SparkRays,
  WhyLightningSvg,
} from "@/components/ui/PixelGraphics";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const CHECKLIST_ITEMS = [
  "Design that converts",
  "Tech that scales",
  "Business-focused approach",
  "Fast and reliable delivery",
] as const;

export function WhyClickwise() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      tl.from(
        "[data-why-lightning]",
        {
          y: -18,
          scale: 0.88,
          opacity: 0,
          duration: 0.55,
          ease: MOTION.ease.playful,
          clearProps: "transform,opacity",
        },
        0
      )
        .from(
          "[data-why-rays]",
          {
            scale: 0.5,
            opacity: 0,
            x: 8,
            y: 8,
            duration: 0.4,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.16
        )
        .from(
          "[data-why-heading]",
          {
            yPercent: 100,
            duration: 0.55,
            ease: MOTION.ease.text,
            clearProps: "transform",
          },
          0.12
        )
        .from(
          "[data-why-blue-box]",
          {
            scaleX: 0.25,
            opacity: 0,
            transformOrigin: "left center",
            duration: 0.5,
            ease: MOTION.ease.text,
            clearProps: "transform,opacity",
          },
          0.26
        )
        .from(
          "[data-why-check-item]",
          {
            x: 16,
            opacity: 0,
            duration: 0.42,
            stagger: MOTION.stagger.checklist,
            ease: MOTION.ease.standard,
            clearProps: "transform,opacity",
          },
          0.32
        );
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="why-clickwise"
      ref={sectionRef}
      className="relative scroll-mt-3 bg-[#FDF3A2] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-8">
          {/* Left: Pixel lightning bolt + pink rays */}
          <div className="relative flex justify-start md:col-span-2 lg:col-span-2">
            <div className="relative w-[114px] sm:w-[132px]">
              <div
                data-why-rays
                aria-hidden="true"
                className="pointer-events-none -ml-6 -mb-3 w-16 h-14"
              >
                <SparkRays color="#FC1B91" className="h-full w-full" />
              </div>
              <div data-why-lightning className="pl-5">
                <WhyLightningSvg className="h-auto w-[98px] sm:w-[110px]" />
              </div>
            </div>
          </div>

          {/* Center: Eyebrow, Headline, Description */}
          <div className="md:col-span-6 lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="font-sans-cw text-[12px] font-bold uppercase tracking-[0.18em] text-[#080808]">
                WHY CLICKWISE?
              </span>
              <span className="h-[1.25px] w-24 bg-[#080808]" aria-hidden="true" />
            </div>

            <div className="mt-4 overflow-hidden pb-1">
              <h2
                data-why-heading
                className="font-display text-[clamp(2.5rem,5vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#080808]"
              >
                <span className="block">Built for</span>
                <span
                  data-why-blue-box
                  className="cw-highlight-blue mt-1 inline-block px-2 py-0.5"
                >
                  real impact.
                </span>
              </h2>
            </div>

            <p className="font-sans-cw mt-5 max-w-[44ch] text-[16px] sm:text-[17px] font-medium leading-[1.48] text-[#080808]">
              We blend design, technology and strategy to build digital products
              that grow, scale and last.
            </p>
          </div>

          {/* Right: Vertical rule + 4 checklist items */}
          <div className="border-t-[1.25px] border-[#080808] pt-6 md:col-span-4 md:border-t-0 md:border-l-[1.25px] md:pt-2 md:pb-2 md:pl-8 lg:col-span-4 lg:pl-10">
            <ul className="space-y-4 sm:space-y-5">
              {CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item}
                  data-why-check-item
                  className="flex items-center gap-3.5"
                >
                  <CheckSquareIcon className="h-6 w-6 shrink-0" />
                  <span className="font-sans-cw text-[16px] sm:text-[17px] font-bold tracking-[-0.01em] text-[#080808]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SparkRays } from "@/components/ui/PixelGraphics";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  cx: number;
  cy: number;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "(Goals & scope)",
    cx: 96,
    cy: 108,
  },
  {
    number: "02",
    title: "Design",
    subtitle: "(UX & visual)",
    cx: 254,
    cy: 144,
  },
  {
    number: "03",
    title: "Build",
    subtitle: "(Develop & test)",
    cx: 416,
    cy: 96,
  },
  {
    number: "04",
    title: "Launch",
    subtitle: "(Deploy & grow)",
    cx: 582,
    cy: 136,
  },
];

/**
 * Connected 4-lobe organic peanut-chain contour matching body_process.png:
 * lobes alternate high / low / high / low with smooth concave bridges.
 */
const ORGANIC_CHAIN_PATH = [
  "M 18 108",
  "A 78 78 0 0 1 156 58",
  "C 172 78, 184 92, 200 88",
  "A 74 74 0 0 1 310 88",
  "C 326 88, 340 70, 356 46",
  "A 78 78 0 0 1 478 48",
  "C 496 70, 506 86, 524 80",
  "A 80 80 0 1 1 516 184",
  "C 498 164, 488 152, 470 156",
  "A 78 78 0 0 1 352 152",
  "C 338 158, 326 178, 308 198",
  "A 74 74 0 0 1 196 196",
  "C 180 174, 170 162, 152 164",
  "A 78 78 0 0 1 18 108",
  "Z",
].join(" ");

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const contourRef = useRef<SVGPathElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      const contour = contourRef.current;
      if (contour) {
        const len = contour.getTotalLength();
        gsap.set(contour, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(contour, {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: MOTION.ease.text,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      }

      gsap.from("[data-process-heading]", {
        yPercent: 100,
        duration: MOTION.duration.text,
        ease: MOTION.ease.text,
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-process-stage]", {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: MOTION.stagger.process,
        ease: MOTION.ease.standard,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-process-chain]",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-process-rays]", {
        scale: 0.6,
        opacity: 0,
        duration: 0.42,
        ease: MOTION.ease.playful,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-process-chain]",
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative scroll-mt-3 bg-[#FDF3A2] pt-14 pb-18 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Eyebrow + Heading */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="font-sans-cw text-[12px] font-bold uppercase tracking-[0.18em] text-[#080808]">
                PROCESS
              </span>
              <span className="h-[1.25px] w-24 bg-[#080808]" aria-hidden="true" />
            </div>

            <div className="mt-4 overflow-hidden pb-2">
              <h2
                data-process-heading
                className="font-display text-[clamp(2.55rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[#080808]"
              >
                <span className="block">A simple</span>
                <span className="block">and clear</span>
                <span className="cw-highlight-pink mt-1 inline-block px-1.5">
                  process.
                </span>
              </h2>
            </div>
          </div>

          {/* Right column: Connected organic 4-stage SVG contour + electric blue rays */}
          <div
            data-process-chain
            className="relative lg:col-span-8"
          >
            <div
              data-process-rays
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 right-2 z-20 w-14 h-12 sm:-top-10 sm:right-4 sm:w-16 sm:h-14"
            >
              <SparkRays color="#0600FE" className="h-full w-full" />
            </div>

            {/* Desktop & Tablet horizontal organic chain */}
            <div className="relative hidden sm:block">
              <svg
                viewBox="0 0 680 236"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="Four-step studio process: 01 Discover, 02 Design, 03 Build, 04 Launch"
              >
                <path
                  ref={contourRef}
                  d={ORGANIC_CHAIN_PATH}
                  fill="#FFFFFF"
                  stroke="#080808"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                {PROCESS_STAGES.map((stage) => (
                  <g
                    key={stage.number}
                    transform={`translate(${stage.cx - 48}, ${stage.cy - 24})`}
                  >
                    <g data-process-stage>
                      <text
                        x="0"
                        y="14"
                        className="font-sans-cw"
                        fontSize="15"
                        fontWeight="700"
                        fill="#080808"
                      >
                        {stage.number}
                      </text>
                      <text
                        x="0"
                        y="37"
                        className="font-sans-cw"
                        fontSize="20"
                        fontWeight="700"
                        letterSpacing="-0.02em"
                        fill="#080808"
                      >
                        {stage.title}
                      </text>
                      <text
                        x="0"
                        y="56"
                        className="font-sans-cw"
                        fontSize="12.5"
                        fontWeight="500"
                        fill="#080808"
                      >
                        {stage.subtitle}
                      </text>
                    </g>
                  </g>
                ))}
              </svg>
            </div>

            {/* Mobile conservative organic connected vertical-zig-zag lobes */}
            <ol className="relative grid grid-cols-1 gap-4 sm:hidden">
              {PROCESS_STAGES.map((stage, idx) => (
                <li
                  key={stage.number}
                  data-process-stage
                  className={`flex items-center justify-between rounded-[999px] border-[1.75px] border-[#080808] bg-[#FFFFFF] px-7 py-5 ${
                    idx % 2 === 1 ? "ml-6" : "mr-6"
                  }`}
                >
                  <div>
                    <span className="font-sans-cw block text-[13px] font-bold text-[#080808]">
                      {stage.number}
                    </span>
                    <span className="font-sans-cw block text-[20px] font-bold leading-tight text-[#080808]">
                      {stage.title}
                    </span>
                  </div>
                  <span className="font-sans-cw text-[13px] font-medium text-[#080808]">
                    {stage.subtitle}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ServiceCard, type ServiceItem } from "@/components/ui/ServiceCard";
import { BlueSquiggleSvg } from "@/components/ui/PixelGraphics";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    icon: "code",
    line1: "Web",
    line2: "Development",
  },
  {
    id: "web-apps",
    icon: "layers",
    line1: "Web",
    line2: "Applications",
  },
  {
    id: "ecommerce",
    icon: "cart",
    line1: "E-commerce",
    line2: "Solutions",
  },
  {
    id: "ai-engineering",
    icon: "sparkle",
    line1: "AI Product",
    line2: "Engineering",
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const squiggleRef = useRef<SVGPathElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      const squiggle = squiggleRef.current;
      if (squiggle) {
        const len = squiggle.getTotalLength();
        gsap.set(squiggle, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(squiggle, {
          strokeDashoffset: 0,
          duration: 1.0,
          ease: MOTION.ease.text,
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      }

      gsap.from("[data-services-heading]", {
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

      gsap.from("[data-service-card]", {
        y: 26,
        rotate: 2.5,
        opacity: 0,
        duration: 0.58,
        stagger: MOTION.stagger.cards,
        ease: MOTION.ease.playful,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-services-grid]",
          start: "top 84%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-3 overflow-hidden bg-[#FDF3A2] pt-16 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        {/* Eyebrow */}
        <div className="flex items-center gap-4">
          <span className="font-sans-cw text-[12px] font-bold uppercase tracking-[0.18em] text-[#080808]">
            SERVICES
          </span>
          <span className="h-[1.25px] w-24 bg-[#080808]" aria-hidden="true" />
        </div>

        {/* Heading */}
        <div className="mt-4 overflow-hidden pb-2">
          <h2
            data-services-heading
            className="font-display text-[clamp(2.7rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#080808]"
          >
            What we{" "}
            <span className="cw-highlight-pink ml-1 px-1.5 text-[#080808]">
              do
            </span>
          </h2>
        </div>

        {/* Decorative blue squiggle behind right cards matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-28 z-0 w-[290px] sm:-right-4 sm:-top-6 sm:w-[440px] lg:w-[540px]"
        >
          <BlueSquiggleSvg strokeRef={squiggleRef} className="h-auto w-full" />
        </div>

        {/* 4 Service cards matching reference shape & order */}
        <div
          data-services-grid
          className="relative z-10 mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-7"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

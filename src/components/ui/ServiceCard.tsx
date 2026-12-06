"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ServiceIcon } from "./PixelGraphics";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

export interface ServiceItem {
  id: string;
  icon: "code" | "layers" | "cart" | "sparkle";
  line1: string;
  line2: string;
}

export function ServiceCard({ service }: { service: ServiceItem }) {
  const iconRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const onEnter = () => {
    if (prefersReduced || !iconRef.current) return;
    gsap.to(iconRef.current, {
      y: -3,
      scale: 1.08,
      duration: MOTION.duration.hover,
      ease: MOTION.ease.playful,
      overwrite: "auto",
    });
  };

  const onLeave = () => {
    if (prefersReduced || !iconRef.current) return;
    gsap.to(iconRef.current, {
      y: 0,
      scale: 1,
      duration: MOTION.duration.hover,
      ease: MOTION.ease.standard,
      overwrite: "auto",
    });
  };

  return (
    <article
      data-service-card
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      tabIndex={0}
      className="cw-service-card-wrap group relative min-h-[178px] sm:min-h-[192px] lg:min-h-[188px] cursor-default focus-visible:outline-none"
    >
      {/* Parallelogram border & solid offset shadow layer */}
      <div className="cw-service-card-shape" aria-hidden="true" />

      {/* Upright card content matching reference alignment */}
      <div className="relative z-10 flex h-full flex-col justify-between px-7 py-6 sm:px-8 sm:py-7">
        <div ref={iconRef} className="w-fit pt-1">
          <ServiceIcon kind={service.icon} className="h-8 w-8" />
        </div>
        <h3 className="font-sans-cw mt-5 text-[18px] sm:text-[19px] font-bold leading-[1.18] tracking-[-0.02em] text-[#080808]">
          <span className="block">{service.line1}</span>
          <span className="block">{service.line2}</span>
        </h3>
      </div>
    </article>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedStrokeProps {
  children: (pathRef: React.RefObject<SVGPathElement | null>) => React.ReactNode;
  triggerOnScroll?: boolean;
  delay?: number;
  duration?: number;
}

/**
 * Animates an SVG path along its exact path length using stroke-dasharray / stroke-dashoffset.
 */
export function AnimatedStroke({
  children,
  triggerOnScroll = true,
  delay = 0,
  duration = MOTION.duration.section,
}: AnimatedStrokeProps) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    if (prefersReduced) {
      gsap.set(path, { clearProps: "strokeDasharray,strokeDashoffset" });
      return;
    }

    const length = path.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      if (triggerOnScroll) {
        gsap.to(path, {
          strokeDashoffset: 0,
          duration,
          delay,
          ease: MOTION.ease.text,
          scrollTrigger: {
            trigger: path,
            start: "top 88%",
            once: true,
          },
        });
      } else {
        gsap.to(path, {
          strokeDashoffset: 0,
          duration,
          delay,
          ease: MOTION.ease.text,
        });
      }
    });

    return () => ctx.revert();
  }, [prefersReduced, triggerOnScroll, delay, duration]);

  return <>{children(pathRef)}</>;
}

"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  HeroCursorDesktopSvg,
  HeroCursorMobileSvg,
  SparkRays,
} from "@/components/ui/PixelGraphics";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

interface PixelCursorProps {
  variant: "desktop" | "mobile";
  containerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Animates the reference pixel cursor illustration:
 * - Desktop: smooth quickTo pointer parallax + subtle 2-4deg tilt + click rebound & outward pink click marks.
 * - Mobile: zero pointer tracking, lightweight tap/entrance pulse only.
 */
export function PixelCursor({
  variant,
  containerRef,
  className = "",
}: PixelCursorProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const marksRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    if (variant === "mobile") {
      // Mobile lightweight tap animation handled via button/tap trigger on parent or gentle click
      return;
    }

    const host = containerRef?.current;
    if (!host) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const xTo = gsap.quickTo(wrap, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(wrap, "y", { duration: 0.45, ease: "power3.out" });
    const rTo = gsap.quickTo(wrap, "rotation", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 16);
      yTo(ny * 12);
      rTo(nx * 4.5);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rTo(0);
    };

    const onDown = () => {
      gsap.fromTo(
        wrap,
        { scale: 1 },
        {
          scale: 0.9,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: MOTION.ease.playful,
          overwrite: "auto",
        }
      );

      if (marksRef.current) {
        gsap.killTweensOf(marksRef.current);
        gsap.fromTo(
          marksRef.current,
          { opacity: 0, scale: 0.55, x: 4, y: 4 },
          {
            opacity: 1,
            scale: 1.08,
            x: -5,
            y: -5,
            duration: 0.22,
            ease: "power2.out",
            onComplete: () => {
              if (!marksRef.current) return;
              gsap.to(marksRef.current, {
                opacity: 0,
                scale: 1.22,
                duration: 0.24,
                ease: "power2.in",
              });
            },
          }
        );
      }
    };

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });
    host.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [variant, containerRef, prefersReduced]);

  if (variant === "mobile") {
    return (
      <div
        ref={wrapRef}
        data-hero-cursor-mobile
        className={`relative pointer-events-none select-none ${className}`}
      >
        {/* Permanent 3 pink click marks matching mobile reference */}
        <div
          data-hero-pink-marks
          className="absolute -top-6 right-1 w-14 h-12"
          aria-hidden="true"
        >
          <SparkRays color="#FC1B91" className="h-full w-full" />
        </div>
        <HeroCursorMobileSvg className="h-full w-full" />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      data-hero-cursor-desktop
      className={`relative pointer-events-none select-none will-change-transform ${className}`}
    >
      {/* Transient pink click marks that animate outward on desktop click activation */}
      <div
        ref={marksRef}
        className="pointer-events-none absolute -top-6 -left-7 w-14 h-12 opacity-0"
        aria-hidden="true"
      >
        <SparkRays color="#FC1B91" className="h-full w-full" />
      </div>
      <HeroCursorDesktopSvg className="h-full w-full" />
    </div>
  );
}

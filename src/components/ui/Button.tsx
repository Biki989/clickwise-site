"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRightIcon } from "./PixelGraphics";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

export type ButtonVariant = "outline" | "pink" | "blue" | "yellow";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  magnetic?: boolean;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  outline:
    "bg-[#FDF3A2] text-[#080808] border-[1.5px] border-[#080808] px-5 py-2.5 text-[15px] font-bold hover:bg-[#080808] hover:text-[#FDF3A2]",
  pink: "bg-[#FC1B91] text-[#080808] border-0 px-7 py-4 text-[17px] font-bold hover:bg-[#080808] hover:text-[#FC1B91]",
  blue: "bg-[#0600FE] text-[#FFFFFF] border-0 px-7 py-4 text-[18px] font-bold hover:bg-[#080808] hover:text-[#FFFFFF]",
  yellow:
    "bg-[#FDF3A2] text-[#080808] border-[1.5px] border-[#080808] px-7 py-4 text-[17px] font-bold hover:bg-[#080808] hover:text-[#FDF3A2]",
};

export function Button({
  href,
  children,
  variant = "pink",
  className = "",
  onClick,
  magnetic = true,
  ariaLabel,
}: ButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  const isExternal = href.startsWith("http");
  const isInternalRoute = href.startsWith("/");

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!magnetic || prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    gsap.to(el, {
      x: dx,
      y: dy,
      duration: MOTION.duration.micro,
      ease: MOTION.ease.standard,
      overwrite: "auto",
    });
  };

  const handleMouseEnter = () => {
    if (prefersReduced || !arrowRef.current) return;
    gsap.to(arrowRef.current, {
      x: 2.5,
      y: -2.5,
      duration: MOTION.duration.micro,
      ease: MOTION.ease.standard,
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (prefersReduced) return;
    if (btnRef.current) {
      gsap.to(btnRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: MOTION.duration.hover,
        ease: MOTION.ease.playful,
        overwrite: "auto",
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        y: 0,
        duration: MOTION.duration.micro,
        ease: MOTION.ease.standard,
        overwrite: "auto",
      });
    }
  };

  const handlePointerDown = () => {
    if (prefersReduced || !btnRef.current) return;
    gsap.to(btnRef.current, {
      scale: 0.96,
      duration: 0.1,
      ease: "power2.out",
    });
  };

  const handlePointerUp = () => {
    if (prefersReduced || !btnRef.current) return;
    gsap.to(btnRef.current, {
      scale: 1,
      duration: 0.2,
      ease: MOTION.ease.playful,
    });
  };

  const sharedProps = {
    ref: btnRef,
    onClick,
    onMouseMove: handleMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
    "aria-label": ariaLabel,
    className: `font-sans-cw inline-flex items-center justify-center gap-2.5 rounded-none tracking-[-0.01em] transition-colors duration-200 cursor-pointer select-none whitespace-nowrap ${VARIANT_CLASSES[variant]} ${className}`,
  };

  const innerContent = (
    <>
      <span>{children}</span>
      <span ref={arrowRef} className="inline-flex h-3.5 w-3.5 items-center justify-center">
        <ArrowUpRightIcon className="h-3.5 w-3.5" />
      </span>
    </>
  );

  if (isInternalRoute) {
    return (
      <Link href={href} {...sharedProps}>
        {innerContent}
      </Link>
    );
  }

  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...sharedProps}
    >
      {innerContent}
    </a>
  );
}

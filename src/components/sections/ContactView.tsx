"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  BlueSquiggleSvg,
  EnvelopeIcon,
  PhoneIcon,
  SparkRays,
} from "@/components/ui/PixelGraphics";
import { SITE_CONFIG, buildContactMailtoUrl } from "@/lib/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION } from "@/lib/animations";

export function ContactView() {
  const sectionRef = useRef<HTMLElement>(null);
  const squiggleRef = useRef<SVGPathElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.ease.text } });

      const squiggle = squiggleRef.current;
      if (squiggle) {
        const len = squiggle.getTotalLength();
        gsap.set(squiggle, { strokeDasharray: len, strokeDashoffset: len });
      }

      tl.from(
        "[data-contact-eyebrow]",
        { y: 10, opacity: 0, duration: 0.35, clearProps: "transform,opacity" },
        0.05
      )
        .from(
          "[data-contact-line-1]",
          { yPercent: 105, duration: 0.5, clearProps: "transform" },
          0.12
        )
        .from(
          "[data-contact-line-2]",
          { yPercent: 105, duration: 0.52, clearProps: "transform" },
          0.25
        )
        .from(
          "[data-contact-rays-blue]",
          {
            scale: 0.5,
            opacity: 0,
            duration: 0.38,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.38
        )
        .from(
          "[data-contact-copy]",
          { y: 14, opacity: 0, duration: 0.42, clearProps: "transform,opacity" },
          0.45
        )
        .from(
          "[data-contact-card]",
          {
            y: 24,
            rotate: 2,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.3
        )
        .from(
          "[data-contact-rays-pink]",
          {
            scale: 0.5,
            opacity: 0,
            duration: 0.38,
            ease: MOTION.ease.playful,
            clearProps: "transform,opacity",
          },
          0.55
        );

      if (squiggle) {
        tl.to(
          squiggle,
          { strokeDashoffset: 0, duration: 0.9, ease: MOTION.ease.text },
          0.45
        );
      }
    }, section);

    const attachDualRecipients = (anchor: HTMLAnchorElement) => {
    anchor.href = buildContactMailtoUrl();
    window.setTimeout(() => {
      anchor.href = `mailto:${SITE_CONFIG.contactEmail}`;
    }, 300);
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    attachDualRecipients(e.currentTarget);
  };

  const handleEmailPointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    attachDualRecipients(e.currentTarget);
  };

  return () => ctx.revert();
  }, [prefersReduced]);

  const attachDualRecipients = (anchor: HTMLAnchorElement) => {
    anchor.href = buildContactMailtoUrl();
    window.setTimeout(() => {
      anchor.href = `mailto:${SITE_CONFIG.contactEmail}`;
    }, 300);
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    attachDualRecipients(e.currentTarget);
  };

  const handleEmailPointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    attachDualRecipients(e.currentTarget);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative min-h-[calc(100svh-80px)] overflow-hidden bg-[#FDF3A2] pt-8 pb-24 sm:pt-12 sm:pb-28 lg:pt-16"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column matching reference */}
          <div className="lg:col-span-5">
            <div data-contact-eyebrow className="flex items-center gap-4">
              <span className="font-sans-cw text-[12px] font-bold uppercase tracking-[0.18em] text-[#080808]">
                CONTACT
              </span>
              <span className="h-[1.25px] w-24 bg-[#080808]" aria-hidden="true" />
            </div>

            <div className="relative mt-5 w-fit">
              <div
                data-contact-rays-blue
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 -right-14 w-16 h-14 sm:-right-16"
              >
                <SparkRays color="#0600FE" className="h-full w-full -scale-x-100" />
              </div>

              <h1
                id="contact-heading"
                className="font-display font-bold tracking-[-0.03em] leading-[0.96] text-[clamp(3.6rem,7.8vw,6.2rem)] text-[#080808]"
              >
                <span className="block overflow-hidden pb-[0.04em]">
                  <span data-contact-line-1 className="block">
                    Let&rsquo;s
                  </span>
                </span>
                <span className="mt-1 block overflow-hidden py-1.5 pr-4">
                  <span
                    data-contact-line-2
                    className="cw-mobile-pink-bar inline-block min-w-[3.4ch] pr-4 text-[#080808]"
                  >
                    talk.
                  </span>
                </span>
              </h1>
            </div>

            <div
              data-contact-copy
              className="mt-8 border-l-[1.5px] border-[#080808] pl-4 sm:pl-5"
            >
              <p className="font-sans-cw text-[17px] sm:text-[20px] font-medium leading-[1.42] text-[#080808]">
                Have a project in mind?
                <br />
                Get in touch and let&rsquo;s
                <br />
                make it happen.
              </p>
            </div>
          </div>

          {/* Right column: Two stacked slanted parallelogram cards matching reference */}
          <div className="relative flex flex-col gap-7 lg:col-span-7 lg:pl-6">
            {/* Card 1: Email */}
            <div data-contact-card className="relative">
              <div
                data-contact-rays-pink
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 right-6 z-20 w-16 h-14 sm:right-10"
              >
                <SparkRays color="#FC1B91" className="h-full w-full -scale-x-100" />
              </div>

              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                onPointerDown={handleEmailPointerDown}
                onClick={handleEmailClick}
                className="cw-contact-card-wrap cw-contact-card-link group block cursor-pointer focus-visible:outline-none"
              >
                <div className="cw-contact-card-shape" aria-hidden="true" />
                <div className="relative z-10 flex items-center gap-5 px-6 py-6 sm:gap-7 sm:px-9 sm:py-7">
                  <EnvelopeIcon className="h-7 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-8 sm:w-10" />
                  <span
                    aria-hidden="true"
                    className="h-12 w-[1.5px] shrink-0 bg-[#080808]"
                  />
                  <div className="min-w-0">
                    <span className="font-sans-cw block text-[13px] sm:text-[14px] font-bold text-[#080808]">
                      Email
                    </span>
                    <span className="font-sans-cw mt-0.5 block break-all text-[17px] sm:text-[23px] lg:text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#080808] group-hover:text-[#0600FE]">
                      {SITE_CONFIG.contactEmail}
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Card 2: Phone */}
            <div data-contact-card className="cw-contact-card-wrap">
              <div className="cw-contact-card-shape" aria-hidden="true" />
              <div className="relative z-10 flex items-center gap-5 px-6 py-6 sm:gap-7 sm:px-9 sm:py-7">
                <PhoneIcon className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
                <span
                  aria-hidden="true"
                  className="h-12 w-[1.5px] shrink-0 bg-[#080808]"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-sans-cw block text-[13px] sm:text-[14px] font-bold text-[#080808]">
                    Phone
                  </span>
                  {SITE_CONFIG.contactPhoneDisplay ? (
                    <a
                      href={`tel:${SITE_CONFIG.contactPhoneDisplay.replace(/\s+/g, "")}`}
                      className="font-sans-cw mt-0.5 block text-[18px] sm:text-[23px] lg:text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#080808] hover:text-[#0600FE]"
                    >
                      {SITE_CONFIG.contactPhoneDisplay}
                    </a>
                  ) : (
                    <div className="mt-0.5 flex items-baseline gap-3 pr-2 sm:pr-6">
                      <span className="font-sans-cw shrink-0 text-[18px] sm:text-[23px] lg:text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#080808]">
                        +91
                      </span>
                      <span
                        aria-label="Phone number pending"
                        className="h-[1.75px] flex-1 translate-y-[-2px] bg-[#080808]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right electric-blue squiggle emerging from bottom edge matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -bottom-28 z-0 w-[320px] sm:-right-8 sm:-bottom-40 sm:w-[460px] lg:-bottom-48 lg:w-[580px]"
      >
        <BlueSquiggleSvg strokeRef={squiggleRef} className="h-auto w-full" />
      </div>
    </section>
  );
}

"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectTile } from "@/components/ui/ProjectTile";
import { SPIRAL_PROJECTS } from "@/lib/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BREAKPOINTS, MOTION } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const TOTAL = SPIRAL_PROJECTS.length;
const TOTAL_LABEL = String(TOTAL).padStart(2, "0");
const THETA_STEP = 1.02; // angular spacing between consecutive cards along spiral
const FOCAL_THETA = 1.65; // top-center/front focal angle in radians
const SPIRAL_A = 52;
const SPIRAL_B = 33;
const CX = 500;
const CY = 282;

function spiralPoint(theta: number) {
  const clampedTheta = Math.max(0.15, theta);
  const r = SPIRAL_A + SPIRAL_B * clampedTheta;
  return {
    x: CX + r * Math.cos(clampedTheta),
    y: CY + r * Math.sin(clampedTheta) * 0.64, // elliptical fit keeping all cards unclipped inside 520px stage
    r,
  };
}

/**
 * Generates the crisp SVG spiral guide curve using r = a + b*theta.
 */
function buildSpiralSvgPath(): string {
  const pts: string[] = [];
  const steps = 140;
  const maxTheta = 6.9;
  for (let i = 0; i <= steps; i++) {
    const t = 0.25 + (i / steps) * (maxTheta - 0.25);
    const { x, y } = spiralPoint(t);
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function SpiralGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);
  const spiralPathRef = useRef<SVGPathElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const spiralSvgPath = useMemo(() => buildSpiralSvgPath(), []);

  /**
   * Positions all 6 tiles along r = a + b*theta for a continuous focus parameter `focusIndex` (0..TOTAL-1).
   */
  const positionTiles = useCallback((focusFloat: number) => {
    const nearest = Math.max(
      0,
      Math.min(TOTAL - 1, Math.round(focusFloat))
    );
    setActiveIndex(nearest);

    tileRefs.current.forEach((node, idx) => {
      if (!node) return;
      // Offset relative to current focal item
      const delta = idx - focusFloat;
      const theta = FOCAL_THETA + delta * THETA_STEP;

      // Keep items mapped smoothly across the visible spiral trajectory
      const { x, y } = spiralPoint(theta);
      const dist = Math.abs(delta);
      const scale = Math.max(0.58, 1.06 - dist * 0.14);
      const opacity = Math.max(0.28, 1 - dist * 0.2);
      const tilt = Math.max(-7, Math.min(7, delta * 2.4));
      const zIndex = Math.round(40 - dist * 8);

      // Convert viewBox 1000x520 coordinates into % inside the stage
      const leftPct = (x / 1000) * 100;
      const topPct = (y / 520) * 100;

      gsap.set(node, {
        left: `${leftPct}%`,
        top: `${topPct}%`,
        xPercent: -50,
        yPercent: -50,
        scale,
        rotation: tilt,
        opacity,
        zIndex,
      });
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = pinStageRef.current;
    if (!section || !stage) return;

    if (prefersReduced) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(BREAKPOINTS.desktopMin, () => {
      // Initial spiral layout at progress = 0
      positionTiles(0);

      const spiralPath = spiralPathRef.current;
      if (spiralPath) {
        const len = spiralPath.getTotalLength();
        gsap.set(spiralPath, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(spiralPath, {
          strokeDashoffset: 0,
          duration: 1.0,
          ease: MOTION.ease.text,
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      }

      const state = { focus: 0 };
      const st = ScrollTrigger.create({
        trigger: stage,
        start: "top top+=20",
        end: () => `+=${Math.round(window.innerHeight * 1.45)}`,
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          state.focus = self.progress * (TOTAL - 1);
          positionTiles(state.focus);
        },
      });

      scrollTriggerRef.current = st;

      return () => {
        st.kill();
        scrollTriggerRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, [prefersReduced, positionTiles]);

  const selectProject = (index: number) => {
    const clamped = Math.max(0, Math.min(TOTAL - 1, index));
    setActiveIndex(clamped);

    // If desktop scroll trigger is active, smoothly move scroll position to that project's progress
    const st = scrollTriggerRef.current;
    if (st && !prefersReduced && window.innerWidth >= 768) {
      const progress = clamped / (TOTAL - 1);
      const targetScroll = st.start + progress * (st.end - st.start);
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const activeProject = SPIRAL_PROJECTS[activeIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 36) return;
    if (diff < 0) {
      selectProject(Math.min(TOTAL - 1, activeIndex + 1));
    } else {
      selectProject(Math.max(0, activeIndex - 1));
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected work spiral exhibition"
      className="relative scroll-mt-3 bg-[#FDF3A2] pt-14 pb-16 sm:pt-18 sm:pb-20"
    >
      <div
        ref={pinStageRef}
        className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-14"
      >
        {/* Header bar matching reference eyebrow + heading convention */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-sans-cw text-[12px] font-bold uppercase tracking-[0.18em] text-[#080808]">
                WORK
              </span>
              <span className="h-[1.25px] w-24 bg-[#080808]" aria-hidden="true" />
            </div>

            <h2 className="font-display mt-3 text-[clamp(2.5rem,5vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#080808]">
              Selected{" "}
              <span className="cw-highlight-pink ml-1 px-1.5 text-[#080808]">
                work
              </span>
            </h2>
          </div>

          <p className="font-sans-cw max-w-[36ch] text-[14px] font-medium leading-[1.4] text-[#080808]">
            Selected websites. Scroll or choose any tile to inspect and open
            the live build.
          </p>
        </div>

        {/* ===================== DESKTOP SPIRAL STAGE (or Reduced-Motion Stable Grid) ===================== */}
        {prefersReduced ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPIRAL_PROJECTS.map((project, idx) => (
              <ProjectTile
                key={project.id}
                project={project}
                isActive={idx === activeIndex}
                onSelect={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        ) : (
          <>
            {/* Desktop Mathematical Spiral Stage */}
            <div className="relative mt-6 hidden h-[520px] w-full overflow-hidden border-[1.5px] border-[#080808] bg-[#FDF3A2] md:block">
              {/* Background spiral trajectory curve r = a + b*theta */}
              <svg
                viewBox="0 0 1000 520"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  ref={spiralPathRef}
                  d={spiralSvgPath}
                  fill="none"
                  stroke="#0600FE"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  opacity="0.65"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r="6"
                  fill="#FC1B91"
                  stroke="#080808"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Spiral-positioned project cards */}
              {SPIRAL_PROJECTS.map((project, idx) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    tileRefs.current[idx] = el;
                  }}
                  className="absolute w-[230px] lg:w-[264px] will-change-transform"
                >
                  <div className="transition-transform duration-200 hover:scale-[1.06]">
                    <ProjectTile
                      project={project}
                      isActive={idx === activeIndex}
                      onSelect={() => selectProject(idx)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Touch-Friendly Spiral Showcase (< 768px, no pinning trap, zero horizontal overflow) */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative mt-6 overflow-hidden border-[1.5px] border-[#080808] bg-[#FDF3A2] px-4 py-6 md:hidden"
            >
              <svg
                viewBox="0 0 1000 520"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                aria-hidden="true"
              >
                <path
                  d={spiralSvgPath}
                  fill="none"
                  stroke="#0600FE"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-center">
                <div className="w-full max-w-[310px] transition-all duration-300">
                  <ProjectTile
                    project={activeProject}
                    isActive
                    onSelect={() =>
                      selectProject((activeIndex + 1) % TOTAL)
                    }
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Accessible Controls & Active Exhibition Readout */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t-[1.25px] border-[#080808] pt-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-sans-cw text-[14px] font-bold text-[#080808]">
                {activeProject.indexLabel} / {TOTAL_LABEL} — {activeProject.title}
              </p>
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans-cw inline-flex items-center gap-1 border border-[#080808] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-bold text-[#080808] transition-colors hover:bg-[#0600FE] hover:text-[#FFFFFF]"
              >
                <span>Visit live</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="font-sans-cw mt-0.5 text-[13px] font-medium text-[#080808]/80">
              {activeProject.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => selectProject(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="font-sans-cw inline-flex h-11 min-w-[44px] items-center justify-center border-[1.5px] border-[#080808] bg-[#FFFFFF] px-3.5 text-[13px] font-bold text-[#080808] transition-colors hover:bg-[#080808] hover:text-[#FDF3A2] disabled:opacity-40 cursor-pointer"
            >
              ← Prev
            </button>

            <div className="flex items-center gap-1.5" role="group" aria-label="Select project">
              {SPIRAL_PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => selectProject(idx)}
                  aria-label={`Show project ${proj.indexLabel}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className={`font-sans-cw inline-flex h-11 min-w-[44px] items-center justify-center border-[1.5px] border-[#080808] px-2 text-[12px] font-bold transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? "bg-[#FC1B91] text-[#080808]"
                      : "bg-[#FDF3A2] text-[#080808] hover:bg-[#FFFFFF]"
                  }`}
                >
                  {proj.indexLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => selectProject(Math.min(TOTAL - 1, activeIndex + 1))}
              disabled={activeIndex === TOTAL - 1}
              aria-label="Next project"
              className="font-sans-cw inline-flex h-11 min-w-[44px] items-center justify-center border-[1.5px] border-[#080808] bg-[#FFFFFF] px-3.5 text-[13px] font-bold text-[#080808] transition-colors hover:bg-[#080808] hover:text-[#FDF3A2] disabled:opacity-40 cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

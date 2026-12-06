/**
 * Centralized GSAP motion timing, easing, and responsive choreography constants.
 */
export const MOTION = {
  duration: {
    micro: 0.2,
    hover: 0.26,
    text: 0.65,
    section: 0.78,
    heroStep: 0.55,
  },
  ease: {
    standard: "power2.out",
    text: "power3.out",
    playful: "back.out(1.3)",
    smooth: "power2.inOut",
  },
  stagger: {
    cards: 0.1,
    checklist: 0.08,
    process: 0.12,
  },
} as const;

export const BREAKPOINTS = {
  mobileMax: "(max-width: 767px)",
  desktopMin: "(min-width: 768px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

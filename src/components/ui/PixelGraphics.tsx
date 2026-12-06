import React from "react";

interface SvgProps {
  className?: string;
}

/**
 * 3-wedge tapered spark rays used consistently across Mobile Hero,
 * Why Clickwise, Process, and Final CTA.
 */
export function SparkRays({
  color = "#FC1B91",
  className = "",
}: SvgProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon points="8,4 18,2 25,26 17,28" fill={color} />
      <polygon points="34,12 43,19 26,37 20,31" fill={color} />
      <polygon points="48,34 55,44 30,49 28,41" fill={color} />
    </svg>
  );
}

/**
 * Desktop Hero oversized electric-blue pixel cursor arrow.
 * Upright pixel-stepped polygon rotated -21deg inside its frame so the
 * left spine aligns closely with the reference angle.
 */
export function HeroCursorDesktopSvg({ className = "" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 180 210"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(88 106) rotate(-22) translate(-60 -86)">
        <path
          d="M12 10 H24 V22 H36 V34 H48 V46 H60 V58 H72 V70 H84 V82 H96 V94 H108 V106 H120 V118 H84 V130 H96 V154 H108 V178 H84 V190 H72 V166 H60 V142 H48 V118 H36 V130 H24 V142 H12 Z"
          fill="#0600FE"
          shapeRendering="crispEdges"
        />
      </g>
    </svg>
  );
}

/**
 * Mobile Hero white-filled black-pixel-outlined cursor pointer.
 */
export function HeroCursorMobileSvg({ className = "" }: SvgProps) {
  // 14x19 pixel grid rotated +10deg matching mob_cursor.png
  const outlineRects: Array<[number, number, number, number]> = [
    [1, 0, 1, 13],
    [2, 1, 1, 1],
    [3, 2, 1, 1],
    [4, 3, 1, 1],
    [5, 4, 1, 1],
    [6, 5, 1, 1],
    [7, 6, 1, 1],
    [8, 7, 1, 1],
    [9, 8, 1, 1],
    [10, 9, 1, 1],
    [11, 10, 2, 1],
    [8, 11, 5, 1],
    [2, 12, 1, 1],
    [3, 11, 1, 1],
    [4, 10, 1, 1],
    [5, 11, 1, 2],
    [6, 13, 1, 2],
    [7, 15, 1, 2],
    [8, 12, 1, 2],
    [9, 14, 1, 2],
    [10, 16, 1, 1],
    [8, 17, 2, 1],
  ];

  return (
    <svg
      viewBox="0 0 112 148"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(56 76) rotate(11) scale(6.8) translate(-7 -9)">
        {/* White interior */}
        <polygon
          points="1.5,1 11.5,10.5 7.5,11 9.5,16.5 7.5,17 5.5,11.5 2,13"
          fill="#FFFFFF"
        />
        <rect x="2" y="2" width="1" height="10" fill="#FFFFFF" />
        <rect x="3" y="3" width="1" height="8" fill="#FFFFFF" />
        <rect x="4" y="4" width="1" height="6" fill="#FFFFFF" />
        <rect x="5" y="5" width="1" height="6" fill="#FFFFFF" />
        <rect x="6" y="6" width="1" height="7" fill="#FFFFFF" />
        <rect x="7" y="7" width="1" height="8" fill="#FFFFFF" />
        <rect x="8" y="8" width="1" height="3" fill="#FFFFFF" />
        <rect x="9" y="9" width="1" height="2" fill="#FFFFFF" />
        <rect x="10" y="10" width="1" height="1" fill="#FFFFFF" />
        <rect x="7" y="13" width="2" height="2" fill="#FFFFFF" />
        <rect x="8" y="15" width="1" height="2" fill="#FFFFFF" />
        {/* Crisp black pixel outline */}
        {outlineRects.map(([x, y, w, h], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#080808"
            shapeRendering="crispEdges"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Tapered curved electric-blue stroke underneath "internet" in the Hero.
 */
export function CurvedUnderlineSvg({
  className = "",
  strokeRef,
}: SvgProps & { strokeRef?: React.RefObject<SVGPathElement | null> }) {
  return (
    <svg
      viewBox="0 0 420 26"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        ref={strokeRef}
        d="M6 19 C 110 7, 290 6, 412 14"
        stroke="#0600FE"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Bold continuous electric-blue M-squiggle stroke behind Services cards
 * and at the bottom-right of Mobile Hero.
 */
export function BlueSquiggleSvg({
  className = "",
  strokeRef,
}: SvgProps & { strokeRef?: React.RefObject<SVGPathElement | null> }) {
  return (
    <svg
      viewBox="0 0 420 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        ref={strokeRef}
        d="M36 226 C 95 102, 165 24, 184 36 C 202 48, 128 168, 148 182 C 170 198, 286 58, 310 76 C 334 94, 198 258, 224 276 C 250 294, 338 190, 394 148"
        stroke="#0600FE"
        strokeWidth="38"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Pixel lightning bolt in Why Clickwise section (17x22 grid matching crop_lightning.png).
 */
export function WhyLightningSvg({ className = "" }: SvgProps) {
  const blackBlocks: Array<[number, number, number, number]> = [
    // Top cap
    [5, 0, 7, 1],
    [4, 1, 2, 1],
    [10, 1, 2, 1],
    // Upper left slant
    [4, 2, 1, 2],
    [3, 4, 1, 2],
    [2, 6, 1, 2],
    [1, 8, 1, 4],
    // Upper right inward slant
    [10, 2, 1, 1],
    [9, 3, 1, 2],
    [8, 5, 1, 2],
    [7, 7, 1, 1],
    // Middle shelf
    [7, 8, 6, 1],
    [12, 9, 1, 1],
    [11, 10, 1, 1],
    [10, 11, 1, 1],
    [9, 12, 1, 1],
    // Lower left inward step
    [1, 12, 5, 1],
    [4, 13, 1, 2],
    [3, 15, 1, 2],
    [2, 17, 1, 2],
    [1, 19, 1, 3],
    // Lower right slant to tip
    [8, 13, 1, 1],
    [7, 14, 1, 2],
    [6, 16, 1, 2],
    [5, 18, 1, 2],
    [4, 20, 1, 1],
    [2, 21, 2, 1],
  ];

  const whiteBlocks: Array<[number, number, number, number]> = [
    [6, 1, 4, 1],
    [5, 2, 5, 1],
    [5, 3, 4, 1],
    [4, 4, 5, 1],
    [4, 5, 4, 1],
    [3, 6, 5, 1],
    [3, 7, 4, 1],
    [2, 8, 5, 1],
    [2, 9, 10, 1],
    [2, 10, 9, 1],
    [2, 11, 8, 1],
    [6, 12, 3, 1],
    [5, 13, 3, 1],
    [5, 14, 2, 1],
    [4, 15, 3, 1],
    [4, 16, 2, 1],
    [3, 17, 3, 1],
    [3, 18, 2, 1],
    [2, 19, 3, 1],
    [2, 20, 2, 1],
  ];

  return (
    <svg
      viewBox="0 0 112 176"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(0 0) scale(8)">
        {whiteBlocks.map(([x, y, w, h], i) => (
          <rect
            key={`w-${i}`}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#FFFFFF"
            shapeRendering="crispEdges"
          />
        ))}
        {blackBlocks.map(([x, y, w, h], i) => (
          <rect
            key={`b-${i}`}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#080808"
            shapeRendering="crispEdges"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Pixel up-right arrow in Final CTA section (14x14 grid matching crop_cta_arrow.png).
 */
export function CtaPixelArrowSvg({ className = "" }: SvgProps) {
  const blackBlocks: Array<[number, number, number, number]> = [
    [4, 0, 9, 1],
    [3, 1, 1, 2],
    [13, 1, 1, 9],
    [4, 3, 4, 1],
    [10, 6, 1, 4],
    [11, 10, 2, 1],
    // diagonal shaft top-left outline
    [6, 4, 1, 1],
    [5, 5, 1, 1],
    [4, 6, 1, 1],
    [3, 7, 1, 1],
    [2, 8, 1, 1],
    [1, 9, 1, 1],
    [0, 10, 1, 3],
    // diagonal shaft bottom-right outline
    [9, 7, 1, 1],
    [8, 8, 1, 1],
    [7, 9, 1, 1],
    [6, 10, 1, 1],
    [5, 11, 1, 1],
    [4, 12, 1, 1],
    [1, 13, 3, 1],
  ];

  const whiteBlocks: Array<[number, number, number, number]> = [
    [4, 1, 9, 2],
    [8, 3, 5, 3],
    [10, 6, 3, 4],
    [7, 4, 3, 3],
    [6, 5, 3, 3],
    [5, 6, 3, 3],
    [4, 7, 3, 3],
    [3, 8, 3, 3],
    [2, 9, 3, 3],
    [1, 10, 3, 3],
  ];

  return (
    <svg
      viewBox="0 0 98 98"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(2 2) rotate(-2 47 47) scale(6.6)">
        {whiteBlocks.map(([x, y, w, h], i) => (
          <rect
            key={`w-${i}`}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#FFFFFF"
            shapeRendering="crispEdges"
          />
        ))}
        {blackBlocks.map(([x, y, w, h], i) => (
          <rect
            key={`b-${i}`}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#080808"
            shapeRendering="crispEdges"
          />
        ))}
      </g>
    </svg>
  );
}

export function ServiceIcon({
  kind,
  className = "",
}: {
  kind: "code" | "layers" | "cart" | "sparkle";
  className?: string;
}) {
  if (kind === "code") {
    return (
      <svg viewBox="0 0 36 28" fill="none" aria-hidden="true" className={className}>
        <path
          d="M11 7 L4 14 L11 21"
          stroke="#080808"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 7 L32 14 L25 21"
          stroke="#080808"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 5 L15.5 23"
          stroke="#080808"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "layers") {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
        <polygon
          points="16,4 28,10 16,16 4,10"
          stroke="#080808"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M4 16 L16 22 L28 16"
          stroke="#080808"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 22 L16 28 L28 22"
          stroke="#080808"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "cart") {
    return (
      <svg viewBox="0 0 34 32" fill="none" aria-hidden="true" className={className}>
        <path
          d="M3 5 H7.5 L11 21 H26.5 L30 9.5 H9"
          stroke="#080808"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12.5" cy="26" r="2.2" stroke="#080808" strokeWidth="2" />
        <circle cx="24.5" cy="26" r="2.2" stroke="#080808" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 3 C16.9 10.6 21.4 15.1 29 16 C21.4 16.9 16.9 21.4 16 29 C15.1 21.4 10.6 16.9 3 16 C10.6 15.1 15.1 10.6 16 3 Z"
        stroke="#080808"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckSquareIcon({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" aria-hidden="true" className={className}>
      <rect width="22" height="22" rx="4" fill="#080808" />
      <path
        d="M6.2 11.4 L9.4 14.5 L15.8 7.8"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3.2 10.8 L10.8 3.2 M4.5 3.2 H10.8 V9.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowDownIcon({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 14 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 2 V13 M2.8 9.2 L7 13.4 L11.2 9.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownIcon({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className={className}>
      <path
        d="M1.5 1.8 L6 6.2 L10.5 1.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EnvelopeIcon({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 42 32" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2"
        y="2"
        width="38"
        height="28"
        rx="4"
        stroke="#080808"
        strokeWidth="2.8"
      />
      <path
        d="M3.5 5.5 L21 18.5 L38.5 5.5"
        stroke="#080808"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7.8 3.6 C8.7 2.8 10 2.9 10.7 3.9 L13.4 7.7 C14 8.5 13.9 9.6 13.2 10.3 L11.4 12.1 C12.8 15 15.2 17.4 18.1 18.8 L19.9 17 C20.6 16.3 21.7 16.2 22.5 16.8 L26.3 19.5 C27.3 20.2 27.4 21.5 26.6 22.4 L24.6 24.4 C22.9 26.1 20.3 26.7 18 25.8 C11.9 23.4 6.8 18.3 4.4 12.2 C3.5 9.9 4.1 7.3 5.8 5.6 L7.8 3.6 Z"
        fill="#080808"
      />
    </svg>
  );
}

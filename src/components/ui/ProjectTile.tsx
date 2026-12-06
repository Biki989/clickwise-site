"use client";

import React from "react";
import type { SpiralProject } from "@/lib/projects";

/**
 * Pure solid-color graphic preview rendered inside each demonstration tile.
 * Preserves the exact Clickwise palette without gradients, glass, or fake client names.
 */
function PreviewIllustration({
  variant,
  accentColor,
}: {
  variant: SpiralProject["previewVariant"];
  accentColor: SpiralProject["accentColor"];
}) {
  if (variant === "editorial-web") {
    return (
      <svg viewBox="0 0 240 132" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="132" fill="#FDF3A2" />
        <rect x="14" y="14" width="54" height="8" fill="#080808" />
        <rect x="190" y="12" width="36" height="12" stroke="#080808" strokeWidth="1.5" fill="none" />
        <rect x="14" y="38" width="160" height="16" fill="#080808" />
        <rect x="14" y="60" width="112" height="16" fill={accentColor} />
        <rect x="14" y="90" width="84" height="22" fill="#FC1B91" />
        <path d="M188 54 L220 82 L202 86 L210 108 L198 112 L190 90 L176 96 Z" fill="#0600FE" />
      </svg>
    );
  }
  if (variant === "commerce-grid") {
    return (
      <svg viewBox="0 0 240 132" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="132" fill="#FFFFFF" />
        <rect x="0" y="0" width="240" height="24" fill="#080808" />
        <rect x="14" y="8" width="44" height="8" fill="#FDF3A2" />
        <rect x="184" y="6" width="42" height="12" fill="#FC1B91" />
        <rect x="14" y="36" width="64" height="62" fill="#FDF3A2" stroke="#080808" strokeWidth="1.5" />
        <rect x="88" y="36" width="64" height="62" fill="#0600FE" stroke="#080808" strokeWidth="1.5" />
        <rect x="162" y="36" width="64" height="62" fill="#FC1B91" stroke="#080808" strokeWidth="1.5" />
        <rect x="14" y="108" width="90" height="10" fill="#080808" />
        <rect x="162" y="106" width="64" height="14" fill="#080808" />
      </svg>
    );
  }
  if (variant === "ai-workbench") {
    return (
      <svg viewBox="0 0 240 132" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="132" fill="#0600FE" />
        <rect x="14" y="16" width="76" height="100" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <rect x="24" y="28" width="56" height="10" fill="#080808" />
        <rect x="24" y="48" width="46" height="8" fill="#FC1B91" />
        <rect x="24" y="64" width="56" height="8" fill="#FDF3A2" />
        <rect x="102" y="16" width="124" height="64" fill="#FDF3A2" stroke="#080808" strokeWidth="1.5" />
        <path d="M164 30 C166 42 172 48 184 50 C172 52 166 58 164 70 C162 58 156 52 144 50 C156 48 162 42 164 30 Z" fill="#080808" />
        <rect x="102" y="90" width="124" height="26" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <rect x="190" y="96" width="28" height="14" fill="#FC1B91" />
      </svg>
    );
  }
  if (variant === "webapp-metrics") {
    return (
      <svg viewBox="0 0 240 132" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="132" fill="#FDF3A2" />
        <rect x="14" y="14" width="212" height="22" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <rect x="24" y="21" width="60" height="8" fill="#080808" />
        <rect x="14" y="46" width="66" height="72" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
        <rect x="26" y="76" width="12" height="30" fill="#0600FE" />
        <rect x="44" y="62" width="12" height="44" fill="#FC1B91" />
        <rect x="62" y="84" width="12" height="22" fill="#080808" />
        <rect x="90" y="46" width="136" height="72" fill="#080808" />
        <circle cx="132" cy="82" r="22" fill="#FDF3A2" />
        <circle cx="176" cy="82" r="22" fill="#FC1B91" />
      </svg>
    );
  }
  if (variant === "brand-flagship") {
    return (
      <svg viewBox="0 0 240 132" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="132" fill="#FC1B91" />
        <rect x="16" y="18" width="208" height="96" fill="#FFFFFF" stroke="#080808" strokeWidth="2" />
        <rect x="30" y="34" width="120" height="20" fill="#080808" />
        <rect x="30" y="60" width="96" height="14" fill="#0600FE" />
        <rect x="30" y="84" width="68" height="16" fill="#FDF3A2" stroke="#080808" strokeWidth="1.5" />
        <circle cx="186" cy="70" r="22" fill="#FDF3A2" stroke="#080808" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 132" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="132" fill="#FFFFFF" />
      <rect x="14" y="14" width="126" height="104" fill="#FDF3A2" stroke="#080808" strokeWidth="1.5" />
      <rect x="26" y="28" width="84" height="12" fill="#080808" />
      <rect x="26" y="48" width="102" height="28" fill="#FFFFFF" stroke="#080808" strokeWidth="1.5" />
      <rect x="26" y="86" width="102" height="20" fill="#0600FE" />
      <rect x="150" y="14" width="76" height="104" fill="#080808" />
      <rect x="162" y="28" width="52" height="10" fill="#FDF3A2" />
      <rect x="162" y="84" width="52" height="20" fill="#FC1B91" />
    </svg>
  );
}

interface ProjectTileProps {
  project: SpiralProject;
  isActive: boolean;
  onSelect: () => void;
  style?: React.CSSProperties;
  className?: string;
}

export function ProjectTile({
  project,
  isActive,
  onSelect,
  style,
  className = "",
}: ProjectTileProps) {
  const Tag = project.url ? "a" : "button";
  const linkProps = project.url
    ? {
        href: project.url,
        target: project.url.startsWith("http") ? "_blank" : undefined,
        rel: project.url.startsWith("http") ? "noopener noreferrer" : undefined,
      }
    : { type: "button" as const, onClick: onSelect };

  return (
    <Tag
      {...linkProps}
      style={style}
      aria-pressed={!project.url ? isActive : undefined}
      aria-label={`${project.indexLabel} ${project.title} (${project.category})`}
      className={`group text-left block bg-[#FFFFFF] border-[2px] border-[#080808] p-2.5 sm:p-3 rounded-none transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#0600FE] ${
        isActive
          ? "shadow-[6px_6px_0_0_#080808]"
          : "shadow-[4px_4px_0_0_#080808] hover:shadow-[6px_6px_0_0_#0600FE]"
      } ${className}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-[1.5px] border-[#080808]">
        <PreviewIllustration
          variant={project.previewVariant}
          accentColor={project.accentColor}
        />
        <span className="font-sans-cw absolute left-2 top-2 bg-[#080808] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#FDF3A2]">
          {project.isDemonstration ? `Demo ${project.indexLabel}` : project.indexLabel}
        </span>
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <p className="font-sans-cw truncate text-[13px] sm:text-[14px] font-bold leading-tight text-[#080808]">
            {project.title}
          </p>
          <p className="font-sans-cw truncate text-[11px] font-medium text-[#080808]/75">
            {project.category}
          </p>
        </div>
        <span
          aria-hidden="true"
          className={`font-sans-cw shrink-0 px-1.5 py-0.5 text-[11px] font-bold ${
            isActive
              ? "bg-[#FC1B91] text-[#080808]"
              : "bg-[#FDF3A2] text-[#080808]"
          }`}
        >
          {project.url ? "↗" : project.indexLabel}
        </span>
      </div>
    </Tag>
  );
}

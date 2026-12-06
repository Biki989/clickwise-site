"use client";

import React from "react";
import type { SpiralProject } from "@/lib/projects";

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
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      onFocus={onSelect}
      style={style}
      aria-label={`${project.indexLabel} ${project.title} — visit live site`}
      className={`group text-left block bg-[#FFFFFF] border-[2px] border-[#080808] p-2.5 sm:p-3 rounded-none transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#0600FE] ${
        isActive
          ? "shadow-[6px_6px_0_0_#080808]"
          : "shadow-[4px_4px_0_0_#080808] hover:shadow-[6px_6px_0_0_#0600FE]"
      } ${className}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-[1.5px] border-[#080808] bg-[#080808]">
        <img
          src={project.image}
          alt={`${project.title} hero page`}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="font-sans-cw absolute left-2 top-2 bg-[#080808] px-1.5 py-0.5 text-[10px] font-bold tracking-[0.06em] text-[#FDF3A2]">
          {project.indexLabel}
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
          className={`font-sans-cw shrink-0 px-1.5 py-0.5 text-[11px] font-bold transition-colors ${
            isActive
              ? "bg-[#FC1B91] text-[#080808]"
              : "bg-[#FDF3A2] text-[#080808] group-hover:bg-[#0600FE] group-hover:text-[#FFFFFF]"
          }`}
        >
          ↗
        </span>
      </div>
    </a>
  );
}

"use client";

import React, { useId } from "react";

export type CircleLoaderSize = "sm" | "md" | "lg" | "xl" | number;

export interface CircleLoaderProps {
  size?: CircleLoaderSize;
  className?: string;
}

const SIZE_MAP: Record<"sm" | "md" | "lg" | "xl", number> = {
  sm: 32,
  md: 48,
  lg: 72,
  xl: 96,
};

export const CircleLoader: React.FC<CircleLoaderProps> = ({
  size = "lg",
  className = "",
}) => {
  const uniqueId = useId().replace(/:/g, "");
  const outerGradId = `gisl-outer-grad-${uniqueId}`;
  const innerGradId = `gisl-inner-grad-${uniqueId}`;

  const pixelSize = typeof size === "number" ? size : SIZE_MAP[size] ?? 72;
  const isCompact = pixelSize <= 40;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: pixelSize, height: pixelSize }}
    >
      {/* Ambient Pulsing Glow */}
      {!isCompact && (
        <div
          aria-hidden="true"
          className="absolute inset-0 m-auto rounded-full blur-xl pointer-events-none animate-gisl-pulse-glow"
          style={{
            width: "85%",
            height: "85%",
            background:
              "radial-gradient(circle, rgba(30,79,184,0.22) 0%, rgba(47,107,224,0.18) 40%, rgba(255,193,7,0.18) 80%, transparent 100%)",
          }}
        />
      )}

      {/* Circular Vector Loader */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={outerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E4FB8" />
            <stop offset="55%" stopColor="#2F6BE0" />
            <stop offset="100%" stopColor="#FFC107" />
          </linearGradient>

          <linearGradient id={innerGradId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Outer Background Track */}
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="#E6EEFC"
          strokeWidth={isCompact ? 7 : 5.5}
          opacity="0.8"
        />

        {/* Outer Rotating Arc */}
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke={`url(#${outerGradId})`}
          strokeWidth={isCompact ? 7 : 5.5}
          strokeLinecap="round"
          className="animate-gisl-circle-rotate animate-gisl-circle-dash"
        />

        {/* Inner Counter-Rotating Ring & Core */}
        {!isCompact && (
          <>
            <circle
              cx="50"
              cy="50"
              r="27"
              stroke="#E6EEFC"
              strokeWidth="2.5"
              opacity="0.5"
            />
            <circle
              cx="50"
              cy="50"
              r="27"
              stroke={`url(#${innerGradId})`}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="36 133"
              className="animate-gisl-circle-reverse"
            />
            <circle
              cx="50"
              cy="50"
              r="6"
              fill="#0B1F44"
              stroke="#FFC107"
              strokeWidth="1.5"
              className="animate-gisl-pulse-glow"
            />
          </>
        )}
      </svg>
    </div>
  );
};

export default CircleLoader;

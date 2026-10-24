"use client";

import React, { useEffect } from "react";
import CircleLoader from "./CircleLoader";

export interface GlobalLoaderProps {
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

export const GlobalLoader: React.FC<GlobalLoaderProps> = ({
  text = "Loading...",
  fullScreen = true,
  className = "",
}) => {
  useEffect(() => {
    if (!fullScreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [fullScreen]);

  if (!fullScreen) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`w-full py-12 flex flex-col items-center justify-center text-center select-none gap-4 ${className}`}
      >
        <CircleLoader size="lg" />
        <span className="font-montserrat font-semibold text-base text-[#0B1F44] tracking-tight">
          {text}
        </span>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={text}
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B1F44]/35 backdrop-blur-md p-4 select-none animate-in fade-in duration-200 ${className}`}
    >
      <div className="flex flex-col items-center justify-center p-8 sm:p-9 rounded-[24px] bg-white border border-[#E6EEFC] shadow-[0px_20px_50px_rgba(11,31,68,0.16)] max-w-xs w-full text-center gap-5">
        <CircleLoader size="lg" />
        <span className="font-montserrat font-bold text-base text-[#0B1F44] tracking-tight">
          {text}
        </span>
      </div>
    </div>
  );
};

export default GlobalLoader;

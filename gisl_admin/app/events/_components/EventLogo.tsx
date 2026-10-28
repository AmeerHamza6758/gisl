"use client";

import { useState } from "react";

interface EventLogoProps {
  src: string | null | undefined;
  /** Used for the alt text and the initials fallback */
  name: string;
  size?: number;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "?";

/** Square logo thumbnail; falls back to initials when there's no logo or it fails to load */
export default function EventLogo({ src, name, size = 40 }: EventLogoProps) {
  // Remember which URL failed, so a new logo after an edit gets a fresh try
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <div
      className="flex items-center justify-center shrink-0 overflow-hidden rounded-lg border border-[#E6EEFC] bg-white"
      style={{ width: size, height: size }}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- served by the API's /files proxy; dimensions unknown
        <img
          src={src!}
          alt={`${name} logo`}
          className="h-full w-full object-contain p-1"
          loading="lazy"
          onError={() => setFailedSrc(src!)}
        />
      ) : (
        <span
          aria-label={`${name} (no logo)`}
          className="font-montserrat font-semibold text-[13px] leading-none text-[#1E4FB8]"
        >
          {initials(name)}
        </span>
      )}
    </div>
  );
}

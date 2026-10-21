import React from "react";
import { EventTheme } from "./types";

export type { EventTheme };

export const defaultEventThemes: EventTheme[] = [
  {
    id: "theme-1",
    number: "01",
    title: "Sustainable Cities & Communities: Building the Future",
    description:
      "Exploring how cities can become more inclusive, resilient, environmentally responsible, and future-ready through sustainable infrastructure, smart urban planning, clean transportation, renewable energy, and community participation.",
    icon: "building",
    variant: "blue",
  },
  {
    id: "theme-2",
    number: "02",
    title: "Climate Action, Resilience & Environmental Responsibility",
    description:
      "Examining the growing impact of climate change and discussing practical approaches to climate adaptation, mitigation, environmental protection, disaster resilience, and community-based climate action.",
    icon: "cloud",
    variant: "yellow",
  },
  {
    id: "theme-3",
    number: "03",
    title: "AI, Technology & Digital Solutions for Sustainability",
    description:
      "Exploring how artificial intelligence, digital technologies, data, and innovation can support sustainable development while considering responsible technology, digital inclusion, energy consumption, and ethical challenges.",
    icon: "cpu",
    variant: "blue",
  },
  {
    id: "theme-4",
    number: "04",
    title: "Circular Economy & Responsible Consumption",
    description:
      "Discussing how societies and businesses can move from linear production and consumption models toward circular approaches based on resource efficiency, recycling, reuse, responsible production, and waste reduction.",
    icon: "recycle",
    variant: "yellow",
  },
  {
    id: "theme-5",
    number: "05",
    title: "Sustainable Business, Entrepreneurship & Green Innovation",
    description:
      "Exploring how entrepreneurs and businesses can create economic opportunities while addressing environmental and social challenges through green innovation, sustainable finance, responsible business models, and impact-driven entrepreneurship.",
    icon: "trend",
    variant: "blue",
  },
  {
    id: "theme-6",
    number: "06",
    title: "Water, Food & Resource Security",
    description:
      "Examining the importance of water conservation, sustainable agriculture, food security, resource management, and innovative solutions for communities facing environmental and resource pressures.",
    icon: "droplet",
    variant: "yellow",
  },
  {
    id: "theme-7",
    number: "07",
    title: "Youth, Education & the Future of Sustainability",
    description:
      "Highlighting the role of young people, universities, educators, and youth-led organizations in developing new ideas, building sustainability awareness, and preparing future generations to address global challenges.",
    icon: "grad",
    variant: "blue",
  },
  {
    id: "theme-8",
    number: "08",
    title: "Azerbaijan’s Sustainability Transition & Green Development",
    description:
      "Exploring Azerbaijan’s efforts in renewable energy, green growth, environmental protection, sustainable tourism, climate resilience, energy transition, innovation, and sustainable economic development, while examining opportunities for greater regional and international cooperation.",
    icon: "wind",
    variant: "yellow",
  },
];

function ThemeIcon({ name }: { name: string }) {
  switch (name) {
    case "building":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="7" y="2" width="10" height="20" rx="1.5" />
          <path d="M2 10h5v12H2z" />
          <line x1="10" y1="6" x2="14" y2="6" />
          <line x1="10" y1="10" x2="14" y2="10" />
          <line x1="10" y1="14" x2="14" y2="14" />
          <line x1="4.5" y1="14" x2="5" y2="14" />
          <line x1="4.5" y1="18" x2="5" y2="18" />
        </svg>
      );
    case "cloud":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      );
    case "cpu":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="5" width="14" height="14" rx="2" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <path d="M9 1v4" />
          <path d="M15 1v4" />
          <path d="M9 19v4" />
          <path d="M15 19v4" />
          <path d="M1 9h4" />
          <path d="M1 15h4" />
          <path d="M19 9h4" />
          <path d="M19 15h4" />
        </svg>
      );
    case "recycle":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 19H4.8a1.8 1.8 0 0 1-1.57-.88 1.78 1.78 0 0 1 0-1.78L7.2 9.5" />
          <path d="M11 19h8.2a1.8 1.8 0 0 0 1.57-.89 1.78 1.78 0 0 0 0-1.78l-3.95-6.83" />
          <path d="m14 16 3 3-3 3" />
          <path d="m8.2 5.5 3.95 6.83" />
          <path d="m5 10-3-3 3-3" />
          <path d="M14.8 4.9a1.8 1.8 0 0 1 1.57.88 1.78 1.78 0 0 1 0 1.78L12.5 14.5" />
          <path d="m11 2 3 3-3 3" />
        </svg>
      );
    case "trend":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case "droplet":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case "grad":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "wind":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
        </svg>
      );
    default:
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

export interface EventThemesProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  themes?: EventTheme[];
}

export default function EventThemes({
  eyebrow = "KEY FORUM THEMES",
  heading = "8 themes shaping WSF 2027",
  description = "Each theme connects a global challenge with the practical solutions participants will explore together in Baku.",
  themes = defaultEventThemes,
}: EventThemesProps) {
  return (
    <section
      className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-10 overflow-hidden"
      style={{
        backgroundColor: "#F0F5FE",
        backgroundImage: `
          linear-gradient(to right, #E6EEFC 1.5px, transparent 1.5px),
          linear-gradient(to bottom, #E6EEFC 1.5px, transparent 1.5px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      <div className="max-w-[1200px] w-full mx-auto relative z-10 flex flex-col gap-12 sm:gap-14 lg:gap-16">
        
        {/* Head Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
          {/* Heading */}
          <div className="flex flex-col items-start gap-4 max-w-[776px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-[#E0A800] rounded-full" />
              <span className="text-sm font-medium tracking-[0.08em] text-[#1E4FB8] uppercase">
                {eyebrow}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-montserrat text-3xl sm:text-4xl lg:text-[36px] font-bold text-[#0B1F44] leading-tight lg:leading-[44px]">
              {heading}
            </h2>
          </div>

          {/* Subtitle description */}
          <p className="text-base text-[#6B7280] leading-6 max-w-[400px]">
            {description}
          </p>
        </div>

        {/* Board with 8 Themes */}
        <div className="relative w-full">
          
          {/* Dashed wave connector lines (Desktop view) */}
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none z-0"
            aria-hidden="true"
          >
            {/* Row 1 Dashed wave line connecting pins 1, 2, 3, 4 */}
            <svg
              className="absolute top-0 left-0 w-full h-[500px]"
              viewBox="0 0 1200 500"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 120 18 C 220 18, 250 72, 450 72 C 600 72, 630 18, 750 18 C 880 18, 930 72, 1050 72 C 1120 72, 1160 30, 1190 20"
                stroke="rgba(30, 79, 184, 0.38)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>

            {/* Row 2 Dashed wave line connecting pins 5, 6, 7, 8 */}
            <svg
              className="absolute top-[520px] left-0 w-full h-[500px]"
              viewBox="0 0 1200 500"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 120 18 C 220 18, 250 72, 450 72 C 600 72, 630 18, 750 18 C 880 18, 930 72, 1050 72 C 1120 72, 1160 30, 1190 20"
                stroke="rgba(30, 79, 184, 0.38)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>
          </div>

          {/* Grid of 8 theme cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {themes.map((theme, index) => {
              const isEven = index % 2 === 1;
              const isSecondRow = index >= 4;

              // Alternating color configuration
              const isYellow = theme.variant === "yellow" || (theme.variant === undefined && isEven);
              const outerBg = isYellow ? "#FFF6D6" : "#E6EEFC";
              const numberColor = isYellow ? "#E0A800" : "#1E4FB8";
              const iconBg = isYellow ? "#0B1F44" : "#1E4FB8";
              const iconColor = isYellow ? "#FFC107" : "#FFFFFF";
              const pinBg = isYellow ? "#1E4FB8" : "#FFC107";
              const defaultRotationClass = isEven ? "lg:rotate-[1.5deg]" : "lg:-rotate-[1.5deg]";
              const desktopOffsetClass = isEven ? "lg:mt-14" : "lg:mt-0";
              const secondRowMarginClass = isSecondRow ? "lg:mt-12" : "";

              return (
                <div
                  key={theme.id || theme.number}
                  className={`group relative flex flex-col items-center transition-all duration-300 ease-out hover:z-30 ${desktopOffsetClass} ${secondRowMarginClass}`}
                >
                  {/* Pin (anchored on top of card) */}
                  <div
                    className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full z-20 shadow-[0px_4px_8px_rgba(11,31,68,0.3)] border-[3.5px] border-white transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: pinBg }}
                    aria-hidden="true"
                  />

                  {/* Outer Card with Staggered Angle and Colored Border Frame */}
                  <div
                    className={`w-full p-2 rounded-[20px] shadow-[0px_12px_32px_rgba(11,31,68,0.1)] transition-all duration-300 ease-out ${defaultRotationClass} group-hover:rotate-0 group-hover:-translate-y-2 group-hover:shadow-[0px_20px_40px_rgba(11,31,68,0.16)] flex flex-col`}
                    style={{ backgroundColor: outerBg }}
                  >
                    {/* Inner White Panel */}
                    <div className="w-full bg-white rounded-[12px] p-5 sm:p-6 flex flex-col gap-3 min-h-[360px] sm:min-h-[380px] lg:min-h-[390px] h-full justify-between">
                      <div className="flex flex-col gap-3">
                        {/* Top: Number + Icon */}
                        <div className="flex items-center justify-between w-full">
                          <span
                            className="font-montserrat text-4xl font-bold leading-none select-none"
                            style={{ color: numberColor }}
                          >
                            {theme.number}
                          </span>

                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                            style={{
                              backgroundColor: iconBg,
                              color: iconColor,
                            }}
                          >
                            <ThemeIcon name={theme.icon} />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-montserrat text-lg font-semibold text-[#0B1F44] leading-6 pt-1">
                          {theme.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-[#6B7280] leading-5">
                          {theme.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

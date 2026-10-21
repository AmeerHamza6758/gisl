import React from "react";
import { ExperienceItem } from "./types";

export const defaultExperiences: ExperienceItem[] = [
  {
    id: "exp-1",
    themeLabel: "THEME 01",
    number: "01",
    title: "Discuss & exchange",
    icon: "message",
    variant: "white",
    points: [
      "Take part in international sustainability discussions",
      "Exchange ideas with participants from different countries and sectors",
      "Explore practical approaches to sustainable development",
    ],
  },
  {
    id: "exp-2",
    themeLabel: "THEME 02",
    number: "02",
    title: "Learn & present",
    icon: "presentation",
    variant: "yellow",
    points: [
      "Participate in interactive workshops and dialogue sessions",
      "Present sustainability projects, initiatives, and ideas",
      "Explore youth-led approaches to climate and sustainability challenges",
    ],
  },
  {
    id: "exp-3",
    themeLabel: "THEME 03",
    number: "03",
    title: "Connect & grow",
    icon: "share",
    variant: "white",
    points: [
      "Connect with entrepreneurs, researchers, professionals, and changemakers",
      "Develop international professional and academic networks",
      "Strengthen communication, collaboration, and leadership skills",
    ],
  },
  {
    id: "exp-4",
    themeLabel: "THEME 04",
    number: "04",
    title: "Experience & belong",
    icon: "globe",
    variant: "yellow",
    points: [
      "Experience Azerbaijan’s culture, innovation, and sustainable development initiatives",
      "Explore collaboration opportunities with international organisations and participants",
      "Become part of a growing international sustainability community",
    ],
  },
];

function ExperienceIcon({ name }: { name: string }) {
  switch (name) {
    case "message":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFC107"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "presentation":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFC107"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2 3h20" />
          <rect x="4" y="3" width="16" height="12" rx="1" />
          <path d="M12 15v4" />
          <path d="m8 21 4-2 4 2" />
        </svg>
      );
    case "share":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFC107"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      );
    case "globe":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFC107"
          strokeWidth="1.83"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    default:
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFC107"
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

export interface EventExperienceProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  experiences?: ExperienceItem[];
}

export default function EventExperience({
  eyebrow = "THE FORUM EXPERIENCE",
  heading = "What participants will experience",
  subtitle = "Four ways the Forum turns sustainability conversations into connections, skills and action.",
  experiences = defaultExperiences,
}: EventExperienceProps) {
  // Desktop staggered offsets as specified in Figma
  const getDesktopOffset = (index: number) => {
    switch (index) {
      case 0:
        return "lg:mt-0";
      case 1:
        return "lg:mt-[72px]";
      case 2:
        return "lg:mt-[24px]";
      case 3:
        return "lg:mt-[104px]";
      default:
        return "lg:mt-0";
    }
  };

  return (
    <section className="relative w-full bg-[#0B1F44] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1200px] w-full mx-auto flex flex-col gap-12 sm:gap-14 lg:gap-16">
        
        {/* Head Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
          {/* Heading */}
          <div className="flex flex-col items-start gap-4 max-w-[776px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-[#E0A800] rounded-full" />
              <span className="text-sm font-medium tracking-[0.08em] text-[#FFC107] uppercase">
                {eyebrow}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-montserrat text-3xl sm:text-4xl lg:text-[36px] font-bold text-white leading-tight lg:leading-[44px]">
              {heading}
            </h2>
          </div>

          {/* Subtitle description */}
          <p className="text-base text-white/72 leading-6 max-w-[400px]">
            {subtitle}
          </p>
        </div>

        {/* Timeline Tracks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          {experiences.map((item, index) => {
            const isYellowCard = item.variant === "yellow";
            const cardBg = isYellowCard ? "bg-[#FFF6D6]" : "bg-white";
            const checkBg = isYellowCard ? "bg-white" : "bg-[#E6EEFC]";
            const desktopOffset = getDesktopOffset(index);

            return (
              <div
                key={item.id || item.number}
                className={`relative flex flex-col items-center ${desktopOffset}`}
              >
                {/* Track Header: Label + Dot */}
                <div className="flex flex-col items-center gap-2 mb-4 relative z-10">
                  <span className="text-xs uppercase tracking-[0.08em] font-medium text-[#FFC107]">
                    {item.themeLabel}
                  </span>
                  
                  {/* Track Marker Dot */}
                  <div className="w-[10px] h-[10px] rounded-full bg-[#FFC107] ring-4 ring-[#0B1F44] shadow-sm" />
                </div>

                {/* Vertical Dashed Track Line (Desktop and larger) */}
                <div
                  className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-7 bottom-0 w-0 border-l-2 border-dashed border-white/20 pointer-events-none z-0"
                  aria-hidden="true"
                />

                {/* Experience Card */}
                <div
                  className={`relative z-10 w-full ${cardBg} rounded-[20px] p-6 flex flex-col gap-4 shadow-[0px_16px_40px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0px_24px_50px_rgba(0,0,0,0.4)]`}
                >
                  {/* Top Bar: Icon Tile + Number */}
                  <div className="flex items-center justify-between w-full">
                    {/* Icon Tile */}
                    <div className="w-11 h-11 bg-[#0B1F44] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                      <ExperienceIcon name={item.icon} />
                    </div>

                    {/* Number label */}
                    <span className="text-sm font-medium text-[#6B7280]">
                      {item.number}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="font-montserrat text-[22px] font-semibold text-[#0B1F44] leading-7 pt-1">
                    {item.title}
                  </h3>

                  {/* Points List */}
                  <div className="flex flex-col gap-3 pt-1">
                    {item.points.map((point, ptIndex) => (
                      <div
                        key={ptIndex}
                        className="flex items-start gap-2.5"
                      >
                        {/* Check Icon Badge */}
                        <div
                          className={`w-5 h-5 rounded-lg ${checkBg} flex items-center justify-center shrink-0 mt-0.5 shadow-xs`}
                        >
                          <svg
                            className="w-3 h-3 text-[#1E4FB8]"
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="#1E4FB8"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M10 3L4.5 8.5L2 6" />
                          </svg>
                        </div>

                        {/* Point Text */}
                        <p className="text-sm text-[#1A1A1A] leading-5">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

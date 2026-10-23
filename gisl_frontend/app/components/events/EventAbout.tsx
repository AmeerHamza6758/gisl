import { EventPillar } from "./types";

export const defaultEventPillars: EventPillar[] = [
  { id: "dialogue", title: "Dialogue", icon: "message", variant: "blue" },
  { id: "collaboration", title: "Collaboration", icon: "users", variant: "yellow" },
  { id: "knowledge", title: "Knowledge exchange", icon: "book", variant: "blue" },
  { id: "solutions", title: "Practical solutions", icon: "bulb", variant: "yellow" },
];

export interface EventAboutProps {
  eyebrow?: string;
  heading?: string;
  /** First paragraph uses Body/Large; the rest use muted Body/Medium */
  paragraphs?: string[];
  pillars?: EventPillar[];
}

function PillarIcon({ name, color }: { name: string; color: string }) {
  // 24 × 24 grid rendered at 22px → stroke 2 = 1.83px, as in the design
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "message":
      return (
        <svg {...common}>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="7" r="4" />
          <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
          <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
        </svg>
      );
    case "bulb":
      return (
        <svg {...common}>
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </svg>
      );
    default:
      return null;
  }
}

export default function EventAbout({
  eyebrow = "About the forum",
  heading = "A platform built on dialogue, not competition",
  paragraphs = [
    "The World Sustainability Forum (WSF) is an international, multi-stakeholder platform that brings together young leaders, sustainability professionals, entrepreneurs, researchers, innovators, civil society representatives, and changemakers from around the world.",
    "Hosted in Baku, Azerbaijan, the Forum is a space for open dialogue on the environmental, economic, technological, and social challenges shaping our future. Participants explore how governments, businesses, universities, communities, and young people can work together to accelerate sustainable development.",
    "The Forum also gives participants opportunities to exchange experiences, present ideas and initiatives, build international connections, and explore pathways for turning sustainability discussions into meaningful action.",
  ],
  pillars = defaultEventPillars,
}: EventAboutProps) {
  const [lead, ...rest] = paragraphs;

  return (
    <section className="w-full bg-white py-16 lg:py-24">
      <div className="container-page flex flex-col gap-12">
        {/* Content: 456px heading + 64px gap + body (flex) on desktop */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-16">
          <div className="flex flex-col items-start gap-4 lg:w-[456px] lg:shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-[var(--amber-500)]" />
              <span className="text-sm font-medium uppercase leading-5 tracking-[0.08em] text-[var(--blue-600)]">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-montserrat text-[28px] font-bold leading-9 text-[var(--navy-900)] md:text-[36px] md:leading-[44px]">
              {heading}
            </h2>
          </div>

          <div className="flex flex-1 flex-col gap-4">
            {lead && (
              <p className="text-base leading-7 text-[var(--grey-900)] md:text-lg md:leading-7">{lead}</p>
            )}
            {rest.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-base leading-6 text-[var(--grey-600)]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Pillars: 4 × 288px with 16px gaps on desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const isBlue = pillar.variant === "blue";
            return (
              // 4px vertical padding reserves room for the hover lift (Figma "Event/Hover/About · Pillar")
              <div key={pillar.id} className="flex py-1">
                <div
                  className={`flex w-full min-h-[92px] items-center gap-3 rounded-[var(--radius-lg)] border-2 p-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[0px_12px_24px_rgba(11,31,68,0.08)] ${
                    isBlue
                      ? "border-[var(--blue-100)] bg-[var(--blue-50)]"
                      : "border-[#FFEBA3] bg-[var(--yellow-100)]"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] ${
                      isBlue ? "bg-[var(--blue-600)]" : "bg-[var(--navy-900)]"
                    }`}
                  >
                    <PillarIcon name={pillar.icon} color={isBlue ? "#FFFFFF" : "#FFC107"} />
                  </div>
                  <h3 className="flex-1 font-montserrat text-lg font-semibold leading-6 text-[var(--navy-900)]">
                    {pillar.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

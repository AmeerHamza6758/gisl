import Link from "next/link";
import Button from "../Button";

export interface EventHeroProps {
  title?: string;
  slug?: string;
  subtitle?: string;
  hostCountry?: string;
  hostCity?: string;
  eventDates?: string;
  deadline?: string;
  resultsNotice?: string;
}

export default function EventHero({
  title = "World Sustainability Forum 2027",
  slug = "wsf-2027",
  subtitle = "An international, multi-stakeholder platform for dialogue, collaboration and practical solutions — hosted in Baku, Azerbaijan.",
  hostCountry = "Azerbaijan",
  hostCity = "Baku",
  eventDates = "10–13 March 2027",
  deadline = "15 February 2027",
  resultsNotice = "Results are announced within one week after the application deadline.",
}: EventHeroProps) {
  return (
    <section
      className="relative w-full min-h-[760px] flex flex-col justify-end pt-[160px] pb-12 px-4 sm:px-6 md:px-10"
      style={{
        backgroundImage: `
          linear-gradient(180deg, rgba(11, 31, 68, 0.2) 0%, rgba(11, 31, 68, 0.95) 100%),
          linear-gradient(0deg, rgba(11, 31, 68, 0.45), rgba(11, 31, 68, 0.45)),
          url('/images/main-hero-img.png')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1200px] w-full mx-auto flex flex-col gap-12">
        
        {/* Intro */}
        <div className="flex flex-col items-start gap-6 max-w-[800px] w-full">
          
          {/* Tags (Breadcrumb + Status) */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Breadcrumb */}
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.08] border-2 border-white/16 text-xs text-white/72 hover:bg-white/[0.12] transition-colors"
            >
              <span>Programmes</span>
              <svg
                className="w-3 h-3 shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                stroke="#FFC107"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.5 2.5L8 6L4.5 9.5" />
              </svg>
              <span className="text-white font-medium">WSF 2027</span>
            </Link>

            {/* Status */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FFC107] text-[#0B1F44] text-xs font-semibold">
              <svg
                className="w-3 h-3 shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                stroke="#0B1F44"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 3L4.5 8.5L2 6" />
              </svg>
              <span>Applications open</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="font-montserrat text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-tight sm:leading-[64px]">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-white/72 leading-relaxed max-w-[800px]">
            {subtitle}
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-3 flex-wrap pt-2">
            <Button
              variant="primary"
              size="lg"
              href={`/events/${slug}/apply`}
            >
              Apply Now
            </Button>

            <Button
              variant="outline-dark"
              size="lg"
              showIcon={false}
            >
              Explore the forum
            </Button>
          </div>
        </div>

        {/* Key Facts */}
        <div className="w-full flex flex-col gap-4">
          <div className="w-full bg-white/[0.08] border-2 border-white/16 backdrop-blur-[12px] rounded-[20px] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Fact 1: Host country */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#FFC107] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0B1F44"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                  <line x1="4" y1="22" x2="4" y2="15" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs uppercase tracking-[0.08em] text-white/72 leading-tight">
                  Host country
                </span>
                <span className="font-montserrat text-lg font-semibold text-white leading-tight mt-1 truncate">
                  {hostCountry}
                </span>
              </div>
            </div>

            {/* Fact 2: Host city */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#FFC107] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0B1F44"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs uppercase tracking-[0.08em] text-white/72 leading-tight">
                  Host city
                </span>
                <span className="font-montserrat text-lg font-semibold text-white leading-tight mt-1 truncate">
                  {hostCity}
                </span>
              </div>
            </div>

            {/* Fact 3: Event dates */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#FFC107] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0B1F44"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs uppercase tracking-[0.08em] text-white/72 leading-tight">
                  Event dates
                </span>
                <span className="font-montserrat text-lg font-semibold text-white leading-tight mt-1 truncate">
                  {eventDates}
                </span>
              </div>
            </div>

            {/* Fact 4: Application deadline */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#FFC107] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0B1F44"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs uppercase tracking-[0.08em] text-white/72 leading-tight">
                  Application deadline
                </span>
                <span className="font-montserrat text-lg font-semibold text-white leading-tight mt-1 truncate">
                  {deadline}
                </span>
              </div>
            </div>

          </div>

          {/* Results note */}
          <div className="flex items-center gap-2 text-sm text-white/72 px-1">
            <svg
              className="w-4 h-4 text-[#FFC107] shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              stroke="#FFC107"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13.3333 4L6 11.3333L2.66667 8" />
            </svg>
            <span>{resultsNotice}</span>
          </div>
        </div>

      </div>
    </section>
  );
}

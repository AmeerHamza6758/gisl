import Button from "./components/Button";
import Faqs from "./components/FAQS";
import CountdownTimer from "./components/CountdownTimer";
import TimerCounter from "./components/TimerCounter";
import SustainableGoals from "./components/SustainableGoals";
import JoinGisl from "./components/JoinGisl";
import WhoWeAre from "./components/WhoWeAre";
import PackagePriceList from "./components/events/PackagePriceList";
import UpcomingEventCard from "./components/events/UpcomingEventCard";
import Link from "next/link";
import { connection } from "next/server";
import { ROUTES, SECTION_IDS } from "@/lib/routes";
import { getFeaturedEvent, getEvents } from "@/lib/api/events";
import { countEventDays, formatShortDate, hasEventEnded } from "@/lib/format";

const tickerItems = [
  "Sustainable Cities",
  "Climate Action",
  "AI & Technology",
  "Circular Economy",
  "Green Innovation",
  "Water & Food Security",
  "Youth & Education",
  "Green Transition",
];

function formatEventDates(startDate?: string, endDate?: string): string | undefined {
  if (!startDate || !endDate) return undefined;
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return undefined;

  const startDay = start.getDate();
  const endDay = end.getDate();
  const month = end.toLocaleDateString("en-GB", { month: "long" });
  const year = end.getFullYear();

  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${startDay}–${endDay} ${month} ${year}`;
  }
  return `${startDay} ${start.toLocaleDateString("en-GB", { month: "short" })} – ${endDay} ${month} ${year}`;
}

function formatDeadline(deadline?: string): string | undefined {
  if (!deadline) return undefined;
  const d = new Date(deadline);
  if (isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export const instant = false;

export default async function Home() {
  await connection();
  const [featuredEvent, allEvents] = await Promise.all([
    getFeaturedEvent().catch(() => null),
    getEvents().catch(() => null),
  ]);
  const activeEvent = featuredEvent || (allEvents && allEvents.length > 0 ? allEvents[0] : null);

  const eventDates = formatEventDates(activeEvent?.startDate, activeEvent?.endDate);
  const deadlineLabel = formatDeadline(activeEvent?.applicationDeadline);
  const locationLabel =
    activeEvent?.hostCity && activeEvent?.hostCountry
      ? `${activeEvent.hostCity}, ${activeEvent.hostCountry}`
      : undefined;

  const durationDays = countEventDays(activeEvent?.startDate, activeEvent?.endDate);
  const heroStats = [
    {
      label: "Of dialogue & workshops",
      value: durationDays ? `${durationDays} ${durationDays === 1 ? "Day" : "Days"}` : "",
    },
    { label: "Start date", value: formatShortDate(activeEvent?.startDate) },
    { label: "End date", value: formatShortDate(activeEvent?.endDate) },
    { label: activeEvent?.hostCountry ?? "", value: activeEvent?.hostCity ?? "" },
  ].filter((stat) => stat.label && stat.value);
  // Every published event (the API only returns PUBLISHED, sorted by start date) that hasn't finished
  const upcomingEvents = (allEvents ?? []).filter((event) => !hasEventEnded(event.endDate));

  return (
    <main>

      {/* Hero Section */}
      <div className="flex min-h-[100vh] flex-col bg-hero-pattern bg-no-repeat bg-cover bg-center">
        <div className="container-page flex flex-1 flex-col justify-end gap-10 pb-12 pt-32 sm:pt-40 lg:flex-row lg:items-end lg:justify-start lg:gap-16 lg:pb-16 lg:pt-[196px]">
          <div className="flex items-start gap-6 flex-col sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="w-16 h-0.5 shrink-0 bg-[var(--color-yellow-600)]"></div>
              <strong className="font-medium text-sm leading-5 uppercase text-white/90 font-chivo">
                {activeEvent?.name?.toUpperCase() ?? ""}
              </strong>
            </div>
            <h1 className="text-[36px] leading-[44px] sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-16 font-bold text-white font-montserrat">
              Leading Today. <br /> <span className="text-[var(--color-yellow-600)]">Sustaining Tomorrow.</span>
            </h1>

            <p className="text-base leading-6 sm:text-[18px] sm:leading-7 text-white/80">GISL brings people together to learn, lead, and act on the world’s most pressing sustainability challenges through dialogue, collaboration, and long-term thinking.</p>

            <Button variant="primary" iconPosition="right" href={ROUTES.eventPackages(activeEvent?.slug ?? "")}>
              Apply Now
            </Button>

            <div className="bg-white/20 w-full h-px">

            </div>
            {heroStats.length > 0 && (
              <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-5 sm:flex sm:w-auto sm:flex-wrap sm:items-start sm:gap-x-10">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse gap-1">
                    <dt className="text-[12px] leading-4 tracking-[0.04em] text-white/60 uppercase">
                      {stat.label}
                    </dt>
                    <dd className="font-montserrat font-bold text-white text-[22px] leading-7 sm:text-[28px] sm:leading-9 whitespace-nowrap">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="box-border flex flex-col items-start p-[32px] gap-[16px] w-[340px] max-w-full h-[315px] bg-[rgba(11,31,68,0.6)] border border-[rgba(255,255,255,0.16)] backdrop-blur-[12px] rounded-[12px] shrink-0">
            <span className="font-chivo font-normal text-[12px] leading-[16px] text-white opacity-70 h-[16px] flex-none">
              FEATURED PROGRAMME
            </span>
            <h2 className="font-montserrat font-bold text-[44px] leading-[52px] text-white h-[52px] flex-none truncate max-w-full">
              {activeEvent?.shortName ?? ""}
            </h2>
            <p className="font-chivo font-normal text-[14px] leading-[20px] text-white opacity-[0.85] self-stretch w-full max-w-[274px] h-[60px] line-clamp-3 overflow-hidden flex-none">
              {activeEvent?.description ?? ""}
            </p>
            <div className="self-stretch w-full h-[1px] bg-[rgba(255,255,255,0.16)] shrink-0 flex-none" />
            <p className="font-chivo font-medium text-[14px] leading-[20px] text-[#E0A800] h-[20px] flex-none truncate">
              {activeEvent
                ? activeEvent.isActive
                  ? `Applications close ${deadlineLabel ?? ""}`
                  : "Applications closed"
                : ""}
            </p>
            <Link
              href={ROUTES.event(activeEvent?.slug ?? "")}
              className="flex flex-row items-center gap-[8px] p-0 h-[20px] flex-none group cursor-pointer hover:underline"
            >
              <span className="font-medium text-[14px] leading-[20px] text-white hover:text-white/80 flex-none">
                See forum details
              </span>
              <img
                src="/icons/arrow-right-light.svg"
                alt=""
                width={16}
                height={16}
                className="w-[16px] h-[16px] shrink-0 flex-none"
              />
            </Link>
          </div>
        </div>
        {/* Slider */}
        <div className="w-full overflow-hidden border-t border-white/10 bg-[#030A1ABF]/75 py-4">
          <style dangerouslySetInnerHTML={{
            __html: `
          @keyframes marquee-ltr {
            0% {
              transform: translate3d(-50%, 0, 0);
            }
            100% {
              transform: translate3d(0%, 0, 0);
            }
          }
          .ticker-track {
            display: flex;
            width: max-content;
            animation: marquee-ltr 25s linear infinite !important;
            will-change: transform;
          }
        `}} />
          <div className="flex w-max ticker-track animate-marquee-ltr">
            <div className="flex items-center gap-8 shrink-0 pr-8">
              {tickerItems.map((item, index) => (
                <div key={`ticker-1-${index}`} className="flex items-center gap-8">
                  <span className="text-sm font-semibold tracking-wide text-white whitespace-nowrap font-montserrat">
                    {item}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="text-[var(--color-yellow-500)] shrink-0"
                  >
                    <path d="M8 0.5a1 1 0 0 1 1 1v4.086l2.889-2.889a1 1 0 1 1 1.414 1.414L10.414 7H14.5a1 1 0 1 1 0 2h-4.086l2.889 2.889a1 1 0 1 1-1.414 1.414L9 10.414V14.5a1 1 0 1 1-2 0v-4.086l-2.889 2.889a1 1 0 1 1-1.414-1.414L5.586 9H1.5a1 1 0 1 1 0-2h4.086L2.697 4.103a1 1 0 1 1 1.414-1.414L7 5.586V1.5a1 1 0 0 1 1-1z" />
                  </svg>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-8 shrink-0 pr-8" aria-hidden="true">
              {tickerItems.map((item, index) => (
                <div key={`ticker-2-${index}`} className="flex items-center gap-8">
                  <span className="text-sm font-semibold tracking-wide text-white whitespace-nowrap font-montserrat">
                    {item}
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="text-[var(--color-yellow-500)] shrink-0"
                  >
                    <path d="M8 0.5a1 1 0 0 1 1 1v4.086l2.889-2.889a1 1 0 1 1 1.414 1.414L10.414 7H14.5a1 1 0 1 1 0 2h-4.086l2.889 2.889a1 1 0 1 1-1.414 1.414L9 10.414V14.5a1 1 0 1 1-2 0v-4.086l-2.889 2.889a1 1 0 1 1-1.414-1.414L5.586 9H1.5a1 1 0 1 1 0-2h4.086L2.697 4.103a1 1 0 1 1 1.414-1.414L7 5.586V1.5a1 1 0 0 1 1-1z" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Whoe We are */}
      <WhoWeAre />
      {/* Why choose GISL */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-page flex flex-col items-center gap-12">

          <div className="flex flex-col items-center text-center gap-3 max-w-[1200px] w-full">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-[#B38600]"></div>
              <span className="text-sm font-medium tracking-wider uppercase text-[#1E4FB8]">
                WHY CHOOSE GISL
              </span>
            </div>

            <h2 className="font-montserrat text-3xl sm:text-4xl text-[#0B1F44] font-bold text-center">
              Why participants choose GISL
            </h2>

            <p className="text-base sm:text-lg text-[#6B7280] text-center max-w-[800px]">
              Real work, clear fees, experienced practitioners and recognition that lasts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">

            <div className="lg:col-span-8 bg-[#E6EEFC] border border-[#0B1F44]/[0.06] rounded-[20px] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 min-h-[340px]">
              <div className="flex flex-col items-start gap-3 max-w-[351px]">
                <div className="w-12 h-12 bg-white rounded-xl shadow-[0px_8px_24px_rgba(11,31,68,0.06)] flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                    <path d="m9 14 2 2 4-4" />
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-semibold text-[#0B1F44] leading-6">
                  Applied projects with real deliverables
                </h3>
                <p className="text-sm text-[#6B7280] leading-5">
                  Turn global targets into projects, proposals and policy recommendations you can take home.
                </p>
              </div>

              <div className="flex flex-col gap-2 w-full md:w-[351px] shrink-0">
                <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E6EEFC] rounded-lg flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </div>
                  <div className="flex-1 flex flex-col min-w-0">
                    <span className="text-sm font-medium text-[#0B1F44] leading-tight truncate">Challenge research</span>
                    <span className="text-xs text-[#6B7280] truncate">Map the problem and who it affects</span>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#F0F5FE] flex items-center justify-center text-xs text-[#1E4FB8] font-normal shrink-0">
                    1
                  </div>
                </div>

                <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E6EEFC] rounded-lg flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                      <path d="M10 13h4" />
                      <path d="M10 17h4" />
                    </svg>
                  </div>
                  <div className="flex-1 flex flex-col min-w-0">
                    <span className="text-sm font-medium text-[#0B1F44] leading-tight truncate">Project proposal</span>
                    <span className="text-xs text-[#6B7280] truncate">A clear plan you can pitch and build</span>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#F0F5FE] flex items-center justify-center text-xs text-[#1E4FB8] font-normal shrink-0">
                    2
                  </div>
                </div>

                <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E6EEFC] rounded-lg flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="3" x2="21" y1="22" y2="22" />
                      <line x1="6" x2="6" y1="18" y2="11" />
                      <line x1="10" x2="10" y1="18" y2="11" />
                      <line x1="14" x2="14" y1="18" y2="11" />
                      <line x1="18" x2="18" y1="18" y2="11" />
                      <polygon points="12 2 20 7 4 7" />
                    </svg>
                  </div>
                  <div className="flex-1 flex flex-col min-w-0">
                    <span className="text-sm font-medium text-[#0B1F44] leading-tight truncate">Policy recommendation</span>
                    <span className="text-xs text-[#6B7280] truncate">Evidence-based advice for decision-makers</span>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#F0F5FE] flex items-center justify-center text-xs text-[#1E4FB8] font-normal shrink-0">
                    3
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#FFF6D6] border border-[#0B1F44]/[0.06] rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-6 min-h-[340px]">
              <div className="flex flex-col items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-xl shadow-[0px_8px_24px_rgba(11,31,68,0.06)] flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                    <circle cx="7.5" cy="7.5" r=".5" fill="#1E4FB8" />
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-semibold text-[#0B1F44] leading-6">
                  Transparent fee structures and funding options
                </h3>
              </div>

              <PackagePriceList
                eventSlug={activeEvent?.slug}
                initialPackages={activeEvent?.packages}
              />
            </div>

            <div className="lg:col-span-4 bg-[#F4F6FA] border border-[#0B1F44]/[0.06] rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-6 min-h-[360px]">
              <div className="flex flex-col items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-xl shadow-[0px_8px_24px_rgba(11,31,68,0.06)] flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-semibold text-[#0B1F44] leading-6">
                  International faculty of experienced practitioners
                </h3>
                <p className="text-sm text-[#6B7280] leading-5">
                  Learn from practitioners in negotiation, policy design and strategic leadership.
                </p>
              </div>

              <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.08)] rounded-xl p-4 flex flex-col gap-3 w-full">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#0B1F44] border-2 border-white flex items-center justify-center text-xs text-white font-medium shrink-0">
                    AR
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#1E4FB8] border-2 border-white flex items-center justify-center text-xs text-white font-medium shrink-0 -ml-2.5">
                    MK
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#FFC107] border-2 border-white flex items-center justify-center text-xs text-[#0B1F44] font-medium shrink-0 -ml-2.5">
                    SL
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#E5E7EB] border-2 border-white flex items-center justify-center text-xs text-[#0B1F44] font-medium shrink-0 -ml-2.5">
                    +12
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-[#F0F5FE] text-[#1E4FB8] rounded-full px-3 py-1 text-xs font-medium">Negotiation</span>
                  <span className="bg-[#F0F5FE] text-[#1E4FB8] rounded-full px-3 py-1 text-xs font-medium">Policy design</span>
                  <span className="bg-[#F0F5FE] text-[#1E4FB8] rounded-full px-3 py-1 text-xs font-medium">Leadership</span>
                </div>
              </div>
            </div>

            {/* 4. Ongoing mentorship and alumni engagement */}
            <div className="lg:col-span-4 bg-[#FFFBEB] border border-[#0B1F44]/[0.06] rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-6 min-h-[360px]">
              <div className="flex flex-col items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-xl shadow-[0px_8px_24px_rgba(11,31,68,0.06)] flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-semibold text-[#0B1F44] leading-6">
                  Ongoing mentorship and alumni engagement
                </h3>
                <p className="text-sm text-[#6B7280] leading-5">
                  Fellows and mentors keep working together long after the programme ends.
                </p>
              </div>

              <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.08)] rounded-xl p-4 flex items-center justify-between w-full">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#1E4FB8] text-white flex items-center justify-center text-xs font-medium">
                    1
                  </div>
                  <span className="text-xs text-[#1A1A1A]">Forum</span>
                </div>

                <div className="h-[2px] bg-[#D1D5DB] flex-1 mx-2 -mt-5"></div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#FFC107] text-[#0B1F44] flex items-center justify-center text-xs font-medium">
                    2
                  </div>
                  <span className="text-xs text-[#1A1A1A]">Mentorship</span>
                </div>

                <div className="h-[2px] bg-[#D1D5DB] flex-1 mx-2 -mt-5"></div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#0B1F44] text-white flex items-center justify-center text-xs font-medium">
                    3
                  </div>
                  <span className="text-xs text-[#1A1A1A]">Alumni</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#F0F5FE] border border-[#0B1F44]/[0.06] rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-6 min-h-[360px]">
              <div className="flex flex-col items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-xl shadow-[0px_8px_24px_rgba(11,31,68,0.06)] flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E4FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="font-montserrat text-lg font-semibold text-[#0B1F44] leading-6">
                  Credentials linked to demonstrable achievement
                </h3>
                <p className="text-sm text-[#6B7280] leading-5">
                  Certificates that reflect meaningful work and achievement.
                </p>
              </div>

              <div className="bg-white border border-[#B38600]/40 shadow-[0px_8px_24px_rgba(11,31,68,0.08)] rounded-xl p-4 flex items-center gap-3 w-full">
                <div className="w-12 h-12 rounded-full bg-[#FFC107] flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B1F44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-[#0B1F44] leading-tight truncate">Certificate of Participation</span>
                  <span className="text-xs text-[#6B7280] truncate">{activeEvent?.name ?? "World Sustainability Forum"}</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Counter */}
      <TimerCounter
        deadline={activeEvent?.applicationDeadline}
        eventDates={eventDates}
        location={locationLabel}
        description={activeEvent?.resultsNotice ?? undefined}
        eventSlug={activeEvent?.slug}
        eventName={activeEvent?.shortName || activeEvent?.name}
      />
      {/* 17 Goals */}

      <SustainableGoals />


      {/* Upcoming forums */}
      <section id={SECTION_IDS.upcomingForums} className="bg-[#0B1F44] py-12 md:py-24 scroll-mt-4">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full mx-auto">
            <div className="flex flex-col gap-4 items-start">
              <div className="flex items-center gap-2">
                <div className="w-16 h-[2px] bg-[#FFC107]"></div>
                <p className="text-sm text-[#FFC107] font-medium uppercase tracking-wider">Upcoming programmes</p>
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-[44px] text-white font-montserrat font-bold leading-tight">Upcoming Forums</h3>
            </div>

            <p className="max-w-[420px] text-sm sm:text-base text-white/72 leading-relaxed">
              Explore upcoming international forums and leadership programmes bringing together emerging leaders, practitioners, and institutions from around the world.
            </p>
          </div>
          {upcomingEvents.length > 0 ? (
            <div className="flex flex-col gap-6">
              {upcomingEvents.map((event, i) => (
                <UpcomingEventCard key={event.id} event={event} priority={i === 0} />
              ))}
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-4 rounded-[20px] border-2 border-dashed border-white/14 bg-white/[0.05] px-6 py-12 text-center sm:py-16">
              <span className="text-xs tracking-[0.08em] uppercase text-[#FFC107]">Stay tuned</span>
              <h4 className="font-montserrat text-2xl sm:text-[28px] font-semibold text-white leading-tight">
                No upcoming forums right now
              </h4>
              <p className="max-w-[520px] text-sm sm:text-base text-white/72 leading-relaxed">
                We&rsquo;re preparing our next programme. Get in touch and we&rsquo;ll let you know as soon as
                applications open.
              </p>
              <Button variant="outline-dark" size="md" href={ROUTES.contact}>
                Contact us
              </Button>
            </div>
          )}
        </div>

      </section>
      <JoinGisl />
      {/* FAQ */}
      <Faqs />
    </main >
  );
}

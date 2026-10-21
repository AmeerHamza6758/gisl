import Image from "next/image";
import Button from "./components/Button";
import Faqs from "./components/FAQS";
import CountdownTimer from "./components/CountdownTimer";
import TimerCounter from "./components/TimerCounter";
import SustainableGoals from "./components/SustainableGoals";
import JoinGisl from "./components/JoinGisl";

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

export default function Home() {
  return (
    <main>

      {/* Hero Section */}
      <div className="min-h-[100vh] bg-hero-pattern bg-no-repeat bg-cover bg-center">
        <div className="flex items-end gap-16 px-10 pb-16 pt-[196px]">
          <div className="flex items-start gap-8 flex-col">
            <div className="flex items-center gap-3">
              <div className="w-16 h-0.5 bg-[var(--color-yellow-600)]"></div>
              <strong className="font-medium text-sm leading-5 uppercase text-white/90 font-chivo">WORLD SUSTAINABILITY FORUM 2027</strong>
            </div>
            <h1 className="text-[56px] leading-16 font-bold text-white font-montserrat">
              Leading Today. <br /> <span className="text-[var(--color-yellow-600)]">Sustaining Tomorrow.</span>
            </h1>

            <p className="text-[18px] leading-7 text-white/80">GISL brings people together to learn, lead, and act on the world’s most pressing sustainability challenges through dialogue, collaboration, and long-term thinking.</p>

            <Button variant="primary" iconPosition="right">
              Apply Now
            </Button>

            <div className="bg-white/20 w-full h-px">

            </div>
            <div className="flex items-center gap-12">
              <div className="flex flex-col gap-1">
                <p className="text-[36px] font-bold leading-[44px] text-white">4 Days</p>
                <p className="text-[12px] text-white/60 leading-4">OF DIALOGUE & WORKSHOPS</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[36px] font-bold leading-[44px] text-white">8</p>
                <p className="text-[12px] text-white/60 leading-4">KEY FORUM THEMES</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[36px] font-bold leading-[44px] text-white">10–13</p>
                <p className="text-[12px] text-white/60 leading-4">MARCH 2027</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[36px] font-bold leading-[44px] text-white">Baku</p>
                <p className="text-[12px] text-white/60 leading-4">AZERBAIJAN</p>
              </div>
            </div>
          </div>
          <div className="p-8 rounded-[var(--radius-md)] border border-white/16 bg-[var(--navy-900)]/60 backdrop-blur-xl 
        flex flex-col items-start gap-4">
            <p className="text-[12px] text-white/70 ">FEATURED PROGRAMME</p>
            <h2 className="text-[44px] leading-13 font-bold font-montserrat text-white">WSF 2027</h2>
            <p className="text-sm leading-5 font-normal text-white/85">A 4-day flagship gathering of young leaders, sustainability practitioners and policy experts in Baku, Azerbaijan.</p>
            <div className="h-px bg-white/16 w-full"></div>
            <p className="text-sm leading-5 font-medium text-[var(--color-yellow-600)]">Applications close 15 Feb 2027</p>
            <button className="flex items-center gap-2 text-sm font-medium leading-5 text-white cursor-pointer">See forum details <img src={'/icons/arrow-right-light.svg'} width={20} height={20} /></button>
          </div>



        </div>
        {/* Slider / Continuous Marquee (Left to Right) */}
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
      <section className="py-20 px-10 bg-[var(--color-yellow-50)]">
        <div className="flex items-center gap-16">
          <div className="flex flex-col gap-6 items-start">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-[var(--color-yellow-600)]"></div>
              <p className="text-sm font-medium leading-5 text-[var(--color-primary)]">About GISL</p>
            </div>
            <h1 className="font-bold text-[44px] font-montserrat text-[var(--navy-900)]">Who we are</h1>

            <div className="flex flex-col items-start gap-3">
              <p className="text-[18px] font-normal text-[var(--color-text-main)]">The <span className="text-[var(--navy-900)] font-bold"> Global Institute for Sustainable Leadership (GISL) </span>is an international leadership development organisation preparing individuals, institutions, and communities
                to lead through the defining challenge of our time: building a future that is both prosperous and sustainable.</p>
              <p className="text-base text-[var(--color-text-muted)]">Through international forums and a global community of changemakers that we are building, we turn ambition into capability.</p>
            </div>
            <div className="flex items-stretch gap-4 w-full">

              <div className="flex-1 bg-white rounded-lg border-2
             border-[var(--color-yellow-200)] p-6 flex flex-col gap-3 items-start">
                {/* icon */}
                <div className="h-[40px] w-[40px] rounded-md bg-[var(--color-blue-100)] flex items-center justify-center">
                  <img src={'/icons/mission.svg'} alt="Mission" width={20} height={20} />
                </div>
                <h3 className="font-semibold text-[18px] leading-6 text-[var(--color-primary)] font-montserrat">Our mission</h3>
                <strong className="text-sm font-normal text-[var(--color-text-muted)]">To equip leaders with the skills and network to turn sustainability goals into action.</strong>
              </div>


              <div className="flex-1 bg-white rounded-lg border-2
             border-[var(--color-yellow-200)] p-6 flex flex-col gap-3 items-start">
                {/* icon */}
                <div className="h-[40px] w-[40px] rounded-md bg-[var(--color-blue-100)] flex items-center justify-center">
                  <img src={'/icons/eye.svg'} alt="Vision" width={20} height={20} />
                </div>
                <h3 className="font-semibold text-[18px] leading-6 text-[var(--color-primary)] font-montserrat">Our vision</h3>
                <strong className="text-sm font-normal text-[var(--color-text-muted)]">A world where leaders think in decades, not quarters, and sustainability drives ambition.</strong>
              </div>
            </div>
          </div>
          <div className="w-[576px] h-[560px] shrink-0">
            <Image src={'/images/PhotoWrap.png'} alt="Who we are" width={576} height={560} className="w-full h-full object-cover rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Why choose GISL */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-12">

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

              <div className="flex flex-col gap-2 w-full">
                <div className="bg-white border-2 border-[#FFC107] shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-lg px-3 py-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#0B1F44]">Fully Funded</span>
                  <span className="text-sm font-medium text-[#B38600]">$18.49 fee</span>
                </div>
                <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-lg px-3 py-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#0B1F44]">Forum Access</span>
                  <span className="text-sm font-medium text-[#B38600]">$199</span>
                </div>
                <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-lg px-3 py-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#0B1F44]">Direct Entrance</span>
                  <span className="text-sm font-medium text-[#B38600]">$600</span>
                </div>
                <div className="bg-white shadow-[0px_8px_24px_rgba(11,31,68,0.05)] rounded-lg px-3 py-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#0B1F44]">Invitation Letter</span>
                  <span className="text-sm font-medium text-[#B38600]">$99</span>
                </div>
              </div>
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

            {/* 5. Credentials linked to demonstrable achievement */}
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
                  <span className="text-xs text-[#6B7280] truncate">World Sustainability Forum 2027</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Counter */}
      <TimerCounter deadline="2027-02-15T23:59:59" />
      {/* 17 Goals */}

      <SustainableGoals />


      {/* Upcoming forums */}
      <section className="bg-[#0B1F44] px-4 py-12 sm:px-6 md:px-10 md:py-24 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-[1200px] w-full mx-auto">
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

        <div className="w-full max-w-[1200px] mx-auto bg-white/[0.05] border-2 border-white/14 rounded-[20px] p-6 sm:p-8 shadow-[0px_24px_48px_rgba(0,0,0,0.25)] flex flex-col-reverse lg:flex-row items-stretch lg:items-center justify-between gap-8">
          <div className="flex-1 flex flex-col items-start gap-4 max-w-[700px] w-full">
            <span className="text-xs font-normal tracking-[0.08em] uppercase text-[#FFC107]">
              Featured programme
            </span>

            <h4 className="font-montserrat text-2xl sm:text-[28px] font-semibold text-white leading-tight sm:leading-[36px]">
              World Sustainability Forum 2027
            </h4>

            <p className="text-sm font-normal text-white/72 leading-5">
              The World Sustainability Forum (WSF) is an international, multi-stakeholder platform that brings together young leaders, sustainability professionals, entrepreneurs, researchers, innovators, civil society representatives, and changemakers from around the world.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border-2 border-white/14 text-white text-xs">
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M14.6667 7.99967C14.6667 11.6816 11.6819 14.6663 8.00004 14.6663C4.31814 14.6663 1.33337 11.6816 1.33337 7.99967C1.33337 4.31778 4.31814 1.33301 8.00004 1.33301C11.6819 1.33301 14.6667 4.31778 14.6667 7.99967Z" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 4V8L10.6667 9.33333" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Application Deadline 15 February 2027</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border-2 border-white/14 text-white text-xs">
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Results within one week</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border-2 border-white/14 text-white text-xs">
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M3.33333 2.66699H12.6667C13.403 2.66699 14 3.26395 14 4.00033V13.3337C14 14.07 13.403 14.667 12.6667 14.667H3.33333C2.59695 14.667 2 14.07 2 13.3337V4.00033C2 3.26395 2.59695 2.66699 3.33333 2.66699Z" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.6667 1.33301V3.99967M5.33333 1.33301V3.99967M2 6.66634H14" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Event date 10–13 March 2027</span>
              </div>
            </div>

            <div className="w-full pt-2">
              <Button variant="primary" size="md" className="w-full justify-center">
                Apply Now
              </Button>
            </div>
          </div>

          <div className="relative w-full lg:w-[400px] h-[240px] sm:h-[300px] lg:h-[352px] shrink-0 rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/Baku photo (add image) 1.png"
              alt="World Sustainability Forum Baku Azerbaijan"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 400px"
              priority
            />

            <div className="absolute left-4 bottom-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0B1F44]/75 backdrop-blur-md border border-white/10 text-white text-xs shadow-md">
              <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M13.3333 6.66634C13.3333 10.6663 7.99996 14.6663 7.99996 14.6663C7.99996 14.6663 2.66663 10.6663 2.66663 6.66634C2.66663 5.25185 3.22853 3.8953 4.22872 2.8951C5.22892 1.89491 6.58547 1.33301 7.99996 1.33301C9.41445 1.33301 10.771 1.89491 11.7712 2.8951C12.7714 3.8953 13.3333 5.25185 13.3333 6.66634Z" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 6.66699C10 7.77156 9.10457 8.66699 8 8.66699C6.89543 8.66699 6 7.77156 6 6.66699C6 5.56242 6.89543 4.66699 8 4.66699C9.10457 4.66699 10 5.56242 10 6.66699Z" stroke="#FFC107" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Host country · Azerbaijan</span>
            </div>
          </div>
        </div>
      </section>
      <JoinGisl />
      {/* FAQ */}
      <Faqs />
    </main >
  );
}

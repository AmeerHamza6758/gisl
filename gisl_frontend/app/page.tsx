import Image from "next/image";
import Button from "./components/Button";
import Faqs from "./components/FAQS";
import CountdownTimer from "./components/CountdownTimer";
import TimerCounter from "./components/TimerCounter";
import SustainableGoals from "./components/SustainableGoals";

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

            <div>
              <Button variant="primary" iconPosition="right">
                Apply Now
              </Button>

              <Button variant="ghost" size="md">
                Explore Programmes
              </Button>
            </div >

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

      {/* Counter */}
      <TimerCounter deadline="2027-02-15T23:59:59" />
      {/* 17 Goals */}

      <SustainableGoals />
      {/* Join GISL */}
      <section className="py-24 px-50 "
        style={{
          backgroundImage: `
      linear-gradient(rgba(11, 31, 68, 0.78), rgba(11, 31, 68, 0.78)),
      url('/images/join-GISL.png')
    `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <div className="max-w-[880px] mx-auto text-center flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-16 h-[2px] bg-[#FFC107]"></div>
            <p className="text-sm text-[#FFC107] font-medium uppercase">World Sustainability Forum 2027</p>
            <div className="w-16 h-[2px] bg-[#FFC107]"></div>
          </div>
          <h2 className="text-white text-[56px] font-bold text-center">Join the Global Sustainability Dialogue</h2>
          <div className="flex flex-col items-center gap-3 ">
            <p className="text-center text-white text-[18px]">Sustainability challenges cross borders, sectors, and generations. Addressing them requires knowledge exchange, collaboration, innovation, and collective action.</p>
            <p className="text-center text-white/72 text-base">The World Sustainability Forum 2027 in Baku, Azerbaijan brings together people from different countries and backgrounds to exchange knowledge,
              develop partnerships, explore innovative ideas, and contribute to the global sustainability dialogue.</p>
          </div>

          {/*  */}
          <div className="flex items-center gap-4">
            <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-1">
              <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                <img src={'/icons/link.svg'} alt="Calendar" width={20} height={20} />
              </div>
              <strong className="text-white uppercase text-sm font-medium">Connect</strong>
            </div>
            <div className="w-2 h-2 bg-[#FFC107] rounded-full" />
            <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-1">
              <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                <img src={'/icons/exchange.svg'} alt="Calendar" width={20} height={20} />
              </div>
              <strong className="text-white uppercase text-sm font-medium">Exchange</strong>
            </div>
            <div className="w-2 h-2 bg-[#FFC107] rounded-full" />


            <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-1">
              <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                <img src={'/icons/users.svg'} alt="Calendar" width={20} height={20} />
              </div>
              <strong className="text-white uppercase text-sm font-medium">Collaborate</strong>
            </div>

            <div className="w-2 h-2 bg-[#FFC107] rounded-full" />

            <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-1">
              <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                <img src={'/icons/zap.svg'} alt="Calendar" width={20} height={20} />
              </div>
              <strong className="text-white uppercase text-sm font-medium">Act</strong>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center gap-4">
            <h3 className="text-[22px] text-[#FFC107] text-center font-semibold">Join the World Sustainability Forum 2027 in Azerbaijan</h3>

            <Button variant="primary" size="lg" iconPosition="right" icon={true}>
              Apply Now
            </Button>
          </div>
        </div>

      </section>
      {/* FAQ */}
      <section className="px-10 py-24">
        <Faqs />
      </section>
    </main >
  );
}

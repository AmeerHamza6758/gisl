import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import WhoWeAre from "../components/WhoWeAre";

export const metadata: Metadata = {
  title: "About Us | GISL",
  description: "Learn about GISL — our mission, vision, and the team behind our organization.",
};

const coreValues = [
  {
    title: "Integrity",
    description:
      "We say what we deliver and deliver what we promise — in our finances, our credentials, and our commitments to every participant.",
    icon: "/icons/shield-check.svg",
  },
  {
    title: "Impact Over Optics",
    description:
      "Success is measured by what participants build and implement after our programmes, not by attendance numbers or photographs.",
    icon: "/icons/target.svg",
  },
  {
    title: "Inclusion",
    description:
      "Leadership potential is distributed evenly around the world; opportunity is not. We narrow that gap through accessible pricing and funded opportunities.",
    icon: "/icons/users-navy.svg",
  },
  {
    title: "Rigour",
    description:
      "Our events are grounded in recognised frameworks in negotiation, policy design and strategic leadership.",
    icon: "/icons/book-open.svg",
  },
  {
    title: "Collaboration",
    description:
      "The world’s most significant challenges require cooperation across borders and sectors. Our programmes build lasting professional relationships.",
    icon: "/icons/handshake.svg",
  },
  {
    title: "Accountability",
    description:
      "Every partnership we present is genuine and verifiable. Every fee structure is communicated clearly and transparently.",
    icon: "/icons/clipboard-check.svg",
  },
];

// Row-major order so the two-column list reads as in the design
const whyChooseGisl = [
  "Applied projects with real deliverables",
  "Transparent fee structures and funding options",
  "International faculty of experienced practitioners",
  "Ongoing mentorship and alumni engagement",
  "Credentials linked to demonstrable achievement",
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="About Us"
        subtitle="Preparing individuals, institutions, and communities to lead toward a future that is both prosperous and sustainable."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        image="/images/join-GISL.png"
      />

      {/* Whoe We are */}
      <WhoWeAre />

      <section className="py-16 lg:py-20 bg-white">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-16">
            <div className="flex flex-col gap-6 items-start">
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-8 bg-[var(--color-yellow-600)]"></div>
                <p className="text-sm font-medium leading-5 text-[var(--color-primary)]">Our story</p>
              </div>
              <h2 className="font-bold text-[32px] leading-10 lg:text-[44px] lg:leading-normal font-montserrat text-[var(--navy-900)]">How GISL began</h2>
              <div className="flex flex-col items-start gap-3">
                <p className="text-base lg:text-[18px] font-normal text-[var(--color-text-main)]">GISL began as a small working group of educators, policy practitioners, and youth advocates who recognized the same challenge across every continent where they worked:
                  talented young people with meaningful ideas for sustainable change, but few structured opportunities to develop, test, or implement them.</p>
              </div>
              <div className="flex flex-col items-stretch gap-3 w-full">
                <p className="text-xs text-[#6B7280] uppercase">Started by</p>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-md border-2 py-2 px-3 bg-[#F0F5FE] border-[#E6EEFC] flex items-center gap-2">
                    <div className="h-8 w-8 rounded-md bg-[#1E4FB8] flex items-center justify-center">
                      <img src="/icons/book.svg" alt="Book" />
                    </div>
                    <p className="text-sm font-medium text-[#0B1F44]">Educators</p>
                  </div>

                  <div className="rounded-md border-2 py-2 px-3 bg-[#F0F5FE] border-[#E6EEFC] flex items-center gap-2">
                    <div className="h-8 w-8 rounded-md bg-[#1E4FB8] flex items-center justify-center">
                      <img src="/icons/landmark.svg" alt="Landmark" />
                    </div>
                    <p className="text-sm font-medium text-[#0B1F44]">Policy practitioners</p>
                  </div>


                  <div className="rounded-md border-2 py-2 px-3 bg-[#F0F5FE] border-[#E6EEFC] flex items-center gap-2">
                    <div className="h-8 w-8 rounded-md bg-[#1E4FB8] flex items-center justify-center">
                      <img src="/icons/users-white.svg" alt="Users" />
                    </div>
                    <p className="text-sm font-medium text-[#0B1F44]">Youth advocates</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full shrink-0 bg-[#0B1F44] rounded-lg p-6 sm:p-12 shadow-[0px_24px_48px_0px_#0B1F4433] lg:w-[46%] xl:w-[560px] xl:h-[402px]">
              <div className="flex flex-col items-start gap-6">
                <div className="h-12 w-12 rounded-md bg-[#FFC107] flex items-center justify-center">
                  <img src={'/icons/quote.svg'} alt="Idea" width={22} height={22} />
                </div>
                <strong className="text-[20px] leading-8 sm:text-[24px] sm:leading-9 text-white font-normal font-david-libre">Talented young people with meaningful ideas for sustainable change, but few structured opportunities to develop, test, or implement them.</strong>
                <div className="h-[2px] w-16 bg-[var(--color-yellow-600)]"></div>
                <small className="text-sm text-white/72 font-normal">The challenge we saw on every continent — and the reason GISL exists.</small>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[#0B1F44] py-12 md:py-24">
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full mx-auto ">
            <div className="flex flex-col gap-4 items-start">
              <div className="flex items-center gap-2">
                <div className="w-16 h-[2px] bg-[#FFC107]"></div>
                <p className="text-sm text-[#FFC107] font-medium uppercase tracking-wider">OUR FRAMEWORK</p>
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-[44px] text-white font-montserrat font-bold leading-tight">What We Do</h3>
            </div>

            <p className="max-w-[420px] text-sm sm:text-base text-white/72 leading-relaxed">
              We prepare individuals, institutions and communities to lead through the defining challenge of our time — through practice, policy and a lasting global network.          </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/14 rounded-md shadow-[0px_16px_40px_0px_#0B1F444D] overflow-hidden">
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-y-10 md:gap-y-26">
              <div className="flex flex-col items-start gap-4">
                <img src="/icons/compass.svg" alt="" />
                <h3 className="font-semibold text-white ">Leadership Development</h3>
                <p className="text-sm text-white">Practical, experience-based training in strategic leadership, negotiation, and decision-making under real-world constraints — not lectures, but leadership you practise.</p>
              </div>
              <small className="text-xs text-[#FFC107]">01 / LEADERSHIP</small>
            </div>
            {/* Dividers: horizontal when stacked, vertical in the 3-column row */}
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-y-10 md:gap-y-26 border-y md:border-y-0 md:border-x border-white/14">
              <div className="flex flex-col items-start gap-4">
                <img src="/icons/policy.svg" alt="" />
                <h3 className="font-semibold text-white ">Sustainability & Policy</h3>
                <p className="text-sm text-white">Structured work on the UN Sustainable Development Goals, translating global targets into projects, proposals, and policy recommendations participants can take home and implement.</p>
              </div>
              <small className="text-xs text-[#FFC107]">02 / POLICY</small>
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-y-10 md:gap-y-26">
              <div className="flex flex-col items-start gap-4">
                <img src="/icons/globe.svg" alt="" />
                <h3 className="font-semibold text-white ">Global Community</h3>
                <p className="text-sm text-white">A cross-border network of fellows, mentors, and partner institutions who continue working together long after the programme ends.</p>
              </div>
              <small className="text-xs text-[#FFC107]">03 / COMMUNITY</small>
            </div>

          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="bg-[var(--grey-100)] py-16 md:py-24">
        <div className="container-page flex flex-col gap-12">
          {/* Heading */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-[var(--amber-600)]"></div>
              <p className="text-sm font-medium leading-5 uppercase text-[var(--color-primary)]">Core values</p>
            </div>
            <h2 className="text-center font-montserrat text-[28px] font-bold leading-9 text-[var(--navy-900)] md:text-[36px] md:leading-[44px]">
              What we stand for
            </h2>
          </div>

          {/* Grid — cards keep their natural height (items-start), as in the design */}
          {/* auto-rows-fr: every row (and so every card) matches the tallest card */}
          <div className="grid grid-cols-1 gap-6 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="group flex w-full flex-col items-start gap-4 rounded-[var(--radius-lg)] border border-transparent bg-white px-6 py-8 shadow-[0px_8px_24px_rgba(11,31,68,0.06)] hover:border-[var(--amber-500)]/40 hover:bg-[var(--yellow-50)] hover:shadow-[0px_12px_32px_rgba(11,31,68,0.09)] hover:-translate-y-1 transition-all duration-300 ease-out cursor-default"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] bg-[var(--grey-100)] group-hover:bg-white group-hover:shadow-sm group-hover:scale-105 transition-all duration-300">
                  <img src={value.icon} alt="" width={28} height={28} />
                </div>
                <h3 className="font-montserrat text-lg font-semibold leading-6 text-[var(--amber-600)] group-hover:text-[var(--amber-500)] transition-colors duration-300">{value.title}</h3>
                <p className="text-sm leading-5 text-[var(--color-text-main)] opacity-85">{value.description}</p>
              </div>
            ))}

            {/* Why Choose GISL — spans two card columns on desktop */}
            <div className="flex w-full flex-col items-start gap-4 rounded-[var(--radius-lg)] border border-[rgba(179,134,0,0.3)] bg-[var(--yellow-100)] p-6 sm:p-8 md:col-span-2 hover:border-[rgba(179,134,0,0.55)] hover:bg-[#FFF3C4] hover:shadow-[0px_12px_32px_rgba(179,134,0,0.1)] hover:-translate-y-1 transition-all duration-300 ease-out">
              <h3 className="font-montserrat text-[22px] font-semibold leading-7 text-[var(--navy-900)]">Why Choose GISL</h3>
              <ul className="grid w-full grid-cols-1 items-start gap-3 sm:grid-cols-2">
                {whyChooseGisl.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--amber-600)]">
                      <img src="/icons/check-white.svg" alt="" width={14} height={14} />
                    </span>
                    <span className="text-sm leading-5 text-[var(--color-text-main)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

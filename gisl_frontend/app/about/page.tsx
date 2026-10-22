import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import WhoWeAre from "../components/WhoWeAre";

export const metadata: Metadata = {
  title: "About Us | GISL",
  description: "Learn about GISL — our mission, vision, and the team behind our organization.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="About Us"
        subtitle="Preparing individuals, institutions, and communities to lead toward a future that is both prosperous and sustainable."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        image="/images/about-hero-img.png"
      />

      {/* Whoe We are */}
      <WhoWeAre />

      <section className="py-20 px-10 bg-white">
        <div className="flex items-end gap-16">
          <div className="flex flex-col gap-6 items-start">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-[var(--color-yellow-600)]"></div>
              <p className="text-sm font-medium leading-5 text-[var(--color-primary)]">Our story</p>
            </div>
            <h1 className="font-bold text-[44px] font-montserrat text-[var(--navy-900)]">How GISL began</h1>
            <div className="flex flex-col items-start gap-3">
              <p className="text-[18px] font-normal text-[var(--color-text-main)]">GISL began as a small working group of educators, policy practitioners, and youth advocates who recognized the same challenge across every continent where they worked:
                talented young people with meaningful ideas for sustainable change, but few structured opportunities to develop, test, or implement them.</p>
            </div>
            <div className="flex flex-col items-stretch gap-3 w-full">
              <p className="text-xs text-[#6B7280] uppercase">Started by</p>
              <div className="flex items-center gap-3">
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
          <div className="w-[560px] h-[402px] shrink-0 bg-[#0B1F44] rounded-lg p-12 box-shadow: 0px 24px 48px 0px #0B1F4433;">
            <div className="flex flex-col items-start gap-6">
              <div className="h-12 w-12 rounded-md bg-[#FFC107] flex items-center justify-center">
                <img src={'/icons/quote.svg'} alt="Idea" width={22} height={22} />
              </div>
              <strong className="text-[24px] text-white text-normal leading-9 font-david-libre">Talented young people with meaningful ideas for sustainable change, but few structured opportunities to develop, test, or implement them.</strong>
              <div className="h-[2px] w-16 bg-[var(--color-yellow-600)]"></div>
              <small className="text-sm text-white/72 font-normal">The challenge we saw on every continent — and the reason GISL exists.</small>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[#0B1F44] px-4 py-12 sm:px-6 md:px-10 md:py-24 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full mx-auto  max-w-[1200px]">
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

        <div className="grid grid-cols-3 border border-white/14 rounded-md box-shadow: 0px 16px 40px 0px #0B1F444D; overflow-hidden">
          <div className="p-8">
            <img src="/icons/compass.svg" alt="" />
            <h3 className="font-semibold text-white ">Leadership Development</h3>
          </div>
          <div></div>
          <div></div>

        </div>
      </section>

    </main>
  );
}

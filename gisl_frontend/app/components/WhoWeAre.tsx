import Image from "next/image";

export default function WhoWeAre() {

  return (
    <section className="py-16 lg:py-20 bg-[var(--color-yellow-50)]">
      <div className="container-page flex flex-col gap-10 lg:flex-row lg:gap-16">

        <div className="flex flex-col gap-6 items-start">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-8 bg-[var(--color-yellow-600)]"></div>
            <p className="text-sm font-medium leading-5 text-[var(--color-primary)]">About GISL</p>
          </div>
          <h1 className="font-bold text-[32px] leading-10 lg:text-[44px] lg:leading-normal font-montserrat text-[var(--navy-900)]">Who we are</h1>

          <div className="flex flex-col items-start gap-3">
            <p className="text-base lg:text-[18px] font-normal text-[var(--color-text-main)]">The <span className="text-[var(--navy-900)] font-bold"> Global Institute for Sustainable Leadership (GISL) </span>is an international leadership development organisation preparing individuals, institutions, and communities
              to lead through the defining challenge of our time: building a future that is both prosperous and sustainable.</p>
            <p className="text-base text-[var(--color-text-muted)]">Through international forums and a global community of changemakers that we are building, we turn ambition into capability.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch gap-4 w-full">

            <div className="flex-1 bg-white hover:bg-[var(--color-yellow-50)] rounded-lg border-2 border-[var(--color-yellow-200)] hover:border-white p-6 flex flex-col gap-3 items-start transition-all duration-300 ease-out hover:shadow-[0px_8px_24px_rgba(11,31,68,0.06)] group cursor-default">
              {/* icon */}
              <div className="h-[40px] w-[40px] rounded-md bg-[var(--color-blue-100)] group-hover:bg-white flex items-center justify-center transition-colors duration-300">
                <img src="/icons/mission.svg" alt="Mission" width={20} height={20} />
              </div>
              <h3 className="font-semibold text-[18px] leading-6 text-[var(--color-primary)] font-montserrat">Our mission</h3>
              <strong className="text-sm font-normal text-[var(--color-text-muted)]">To equip leaders with the skills and network to turn sustainability goals into action.</strong>
            </div>

            <div className="flex-1 bg-white hover:bg-[var(--color-yellow-50)] rounded-lg border-2 border-[var(--color-yellow-200)] hover:border-white p-6 flex flex-col gap-3 items-start transition-all duration-300 ease-out hover:shadow-[0px_8px_24px_rgba(11,31,68,0.06)] group cursor-default">
              {/* icon */}
              <div className="h-[40px] w-[40px] rounded-md bg-[var(--color-blue-100)] group-hover:bg-white flex items-center justify-center transition-colors duration-300">
                <img src="/icons/eye.svg" alt="Vision" width={20} height={20} />
              </div>
              <h3 className="font-semibold text-[18px] leading-6 text-[var(--color-primary)] font-montserrat">Our vision</h3>
              <strong className="text-sm font-normal text-[var(--color-text-muted)]">A world where leaders think in decades, not quarters, and sustainability drives ambition.</strong>
            </div>
          </div>
        </div>
        {/* Exactly 576 × 560 from 1280px; scales between 1024–1279; 4:3 full-width when stacked */}
        <div className="w-full aspect-[4/3] shrink-0 lg:w-[42%] lg:aspect-[576/560] xl:w-[576px] xl:h-[560px] xl:aspect-auto">
          <Image src={'/images/PhotoWrap.png'} alt="Who we are" width={576} height={560} sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 42vw, 576px" className="w-full h-full object-cover rounded-2xl" />
        </div>
      </div>
    </section>
  )
}

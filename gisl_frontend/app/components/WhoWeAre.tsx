import Image from "next/image";

export default function WhoWeAre() {

    return(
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
    )
}
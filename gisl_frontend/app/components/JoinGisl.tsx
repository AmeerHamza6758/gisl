import Button from "./Button";
import { ROUTES } from "@/lib/routes";

const pillars = [
    { label: "Connect", icon: "/icons/link.svg" },
    { label: "Exchange", icon: "/icons/exchange.svg" },
    { label: "Collaborate", icon: "/icons/users.svg" },
    { label: "Act", icon: "/icons/zap.svg" },
];

interface JoinGislProps {
  eventSlug?: string;
}

export default function JoinGisl({ eventSlug }: JoinGislProps = {}) {


    return (
        < section className="py-16 lg:py-24"
            style={{
                backgroundImage: `
              linear-gradient(rgba(11, 31, 68, 0.78), rgba(11, 31, 68, 0.78)),
              url('/images/join-GISL.png')
            `,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }
            }>
            <div className="container-page">
            <div className="max-w-[880px] mx-auto text-center flex flex-col items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 sm:w-16 h-[2px] shrink-0 bg-[#FFC107]"></div>
                    <p className="text-sm text-[#FFC107] font-medium uppercase">World Sustainability Forum 2027</p>
                    <div className="w-8 sm:w-16 h-[2px] shrink-0 bg-[#FFC107]"></div>
                </div>
                <h2 className="text-white text-[32px] leading-10 sm:text-[44px] sm:leading-[52px] lg:text-[56px] lg:leading-normal font-bold text-center">Join the Global Sustainability Dialogue</h2>
                <div className="flex flex-col items-center gap-3 ">
                    <p className="text-center text-white text-base sm:text-[18px]">Sustainability challenges cross borders, sectors, and generations. Addressing them requires knowledge exchange, collaboration, innovation, and collective action.</p>
                    <p className="text-center text-white/72 text-base">The World Sustainability Forum 2027 in Baku, Azerbaijan brings together people from different countries and backgrounds to exchange knowledge,
                        develop partnerships, explore innovative ideas, and contribute to the global sustainability dialogue.</p>
                </div>

                {/* Pillars: 2×2 on phones, one row with dot separators from sm */}
                <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
                    {pillars.map((pillar, i) => (
                        <div key={pillar.label} className="contents">
                            {i > 0 && <div className="hidden sm:block w-2 h-2 bg-[#FFC107] rounded-full" />}
                            <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-2">
                                <div className="rounded-md bg-[#FFC107] w-8 h-8 shrink-0 flex items-center justify-center">
                                    <img src={pillar.icon} alt="" width={20} height={20} />
                                </div>
                                <strong className="text-white uppercase text-sm font-medium">{pillar.label}</strong>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col justify-center items-center gap-4">
                    <h3 className="text-lg sm:text-[22px] text-[#FFC107] text-center font-semibold">Join the World Sustainability Forum 2027 in Azerbaijan</h3>

                    <Button variant="primary" size="lg" iconPosition="right" icon={true} href={ROUTES.eventPackages(eventSlug)}>
                        Apply Now
                    </Button>
                </div>
            </div>
            </div>

        </section >
    )
}

import Button from "./Button";

export default function JoinGisl() {


    return (
        < section className="py-24 px-50 "
            style={{
                backgroundImage: `
              linear-gradient(rgba(11, 31, 68, 0.78), rgba(11, 31, 68, 0.78)),
              url('/images/join-GISL.png')
            `,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }
            }>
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
                    <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-2">
                        <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                            <img src={'/icons/link.svg'} alt="Calendar" width={20} height={20} />
                        </div>
                        <strong className="text-white uppercase text-sm font-medium">Connect</strong>
                    </div>
                    <div className="w-2 h-2 bg-[#FFC107] rounded-full" />
                    <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-2">
                        <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                            <img src={'/icons/exchange.svg'} alt="Calendar" width={20} height={20} />
                        </div>
                        <strong className="text-white uppercase text-sm font-medium">Exchange</strong>
                    </div>
                    <div className="w-2 h-2 bg-[#FFC107] rounded-full" />


                    <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-2">
                        <div className="rounded-md bg-[#FFC107] w-8 h-8 flex items-center justify-center">
                            <img src={'/icons/users.svg'} alt="Calendar" width={20} height={20} />
                        </div>
                        <strong className="text-white uppercase text-sm font-medium">Collaborate</strong>
                    </div>

                    <div className="w-2 h-2 bg-[#FFC107] rounded-full" />

                    <div className="rounded-md border-2 border-white/18 backdrop-blur-lg py-2 px-3 flex items-center gap-2">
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

        </section >
    )
}
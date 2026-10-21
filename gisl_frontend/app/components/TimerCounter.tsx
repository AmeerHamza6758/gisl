import Button from "./Button";
import CountdownTimer from "./CountdownTimer";

interface TimerCounterProps {
    /** Application deadline, e.g. "2027-02-15T23:59:59" */
    deadline: string;
    eventDates?: string;
    location?: string;
    description?: string;
}

export default function TimerCounter({
    deadline = "2027-02-15T23:59:59",
    eventDates = "10–13 March 2027",
    location = "Baku, Azerbaijan",
    description = "Results are shared within one week after the deadline.",
}: TimerCounterProps) {
    const targetDate = deadline || "2027-02-15T23:59:59";
    const parsedDate = new Date(targetDate);
    const deadlineLabel = isNaN(parsedDate.getTime())
        ? "15 February 2027"
        : parsedDate.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });

    return (
        <section className="py-24 px-10 mx-auto bg-[#F0F5FE]">
            <div className="flex flex-col items-center gap-6 mx-auto">
                <div className="flex items-center flex-col gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-[2px] bg-[#FFC107]"></div>
                        <p className="text-sm text-[#1E4FB8] font-medium uppercase">Countdown to deadline</p>
                        <div className="w-16 h-[2px] bg-[#FFC107]"></div>
                    </div>

                    <p className="text-[36px] font-bold font-montserrat text-[#0B1F44] text-center">Applications close on <span className="text-[#1E4FB8]">{deadlineLabel}</span></p>
                    <p className="text-base text-center text-[#6B7280]">{description}</p>
                </div>
                {/* Timers */}
                <div className="my-6">
                    <CountdownTimer targetDate={deadline} />
                </div>

                <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center gap-2 bg-white border-2 border-[#D1D5DB] rounded-sm py-2 px-4">
                        <img src={'/icons/calendar-blue.svg'} alt="Calendar" width={20} height={20} />
                        <p className="text-sm text-[#0B1F44] font-normal">{eventDates}</p>
                    </div>

                    <div className="flex items-center gap-2 bg-white border-2 border-[#D1D5DB] rounded-sm py-2 px-4">
                        <img src={'/icons/map-pin-blue.svg'} alt="map-pin-blue" width={20} height={20} />
                        <p className="text-sm text-[#0B1F44] font-normal">{location}</p>
                    </div>
                </div>
                <Button variant="primary" size="lg" iconPosition="right" icon={true}>
                    Apply Now
                </Button>
            </div>

        </section>
    )
}

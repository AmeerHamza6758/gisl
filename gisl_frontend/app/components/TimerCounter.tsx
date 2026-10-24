import Button from "./Button";
import CountdownTimer from "./CountdownTimer";
import { ROUTES } from "@/lib/routes";

interface TimerCounterProps {
  deadline?: string | null;
  eventDates?: string;
  location?: string;
  description?: string;
  eventSlug?: string;
  eventName?: string;
}

export default function TimerCounter({
  deadline,
  eventDates,
  location,
  description,
  eventSlug,
  eventName,
}: TimerCounterProps) {
  const targetDate = deadline;
  const parsedDate = targetDate ? new Date(targetDate) : null;
  const deadlineLabel =
    parsedDate && !isNaN(parsedDate.getTime())
      ? parsedDate.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
      : null;

  return (
    <section className="py-16 lg:py-24 bg-[#F0F5FE]">
      <div className="container-page flex flex-col items-center gap-6">
        <div className="flex items-center flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 sm:w-16 h-[2px] shrink-0 bg-[#FFC107]"></div>
            <p className="text-sm text-[#1E4FB8] font-medium uppercase text-center">
              {eventName ? `Countdown to ${eventName} deadline` : "Countdown to deadline"}
            </p>
            <div className="w-10 sm:w-16 h-[2px] shrink-0 bg-[#FFC107]"></div>
          </div>

          <p className="text-[28px] leading-9 sm:text-[36px] sm:leading-normal font-bold font-montserrat text-[#0B1F44] text-center">
            {deadlineLabel ? (
              <>
                Applications close on <span className="text-[#1E4FB8]">{deadlineLabel}</span>
              </>
            ) : (
              <>
                Applications open for <span className="text-[#1E4FB8]">{eventName ?? "upcoming forum"}</span>
              </>
            )}
          </p>
          {description && (
            <p className="text-base text-center text-[#6B7280]">{description}</p>
          )}
        </div>

        {/* Timers */}
        {deadline && (
          <div className="my-2 sm:my-6">
            <CountdownTimer targetDate={deadline} />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          {eventDates && (
            <div className="flex items-center gap-2 bg-white border-2 border-[#D1D5DB] rounded-sm py-2 px-4">
              <img src="/icons/calendar-blue.svg" alt="Calendar" width={20} height={20} />
              <p className="text-sm text-[#0B1F44] font-normal">{eventDates}</p>
            </div>
          )}

          {location && (
            <div className="flex items-center gap-2 bg-white border-2 border-[#D1D5DB] rounded-sm py-2 px-4">
              <img src="/icons/map-pin-blue.svg" alt="map-pin-blue" width={20} height={20} />
              <p className="text-sm text-[#0B1F44] font-normal">{location}</p>
            </div>
          )}
        </div>

        <Button
          variant="primary"
          size="lg"
          iconPosition="right"
          icon={true}
          href={ROUTES.eventPackages(eventSlug ?? "")}
        >
          Apply Now
        </Button>
      </div>
    </section>
  );
}

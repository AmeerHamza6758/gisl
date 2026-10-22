"use client";
import { useState } from "react";
import Image from "next/image";

interface Goal {
    number: number | string;
    title: string;
    description: string;
    color: string;
}

const ICON_DIR = "/icons/17 Sustainable Development Goals";

const goals: Goal[] = [
    {
        number: 1,
        title: "No Poverty",
        description: "End poverty in all its forms everywhere.",
        color: "#E5243B",
    },
    {
        number: 2,
        title: "Zero Hunger",
        description: "End hunger, achieve food security and improved nutrition and promote sustainable agriculture.",
        color: "#DDA63A",
    },
    {
        number: 3,
        title: "Good Health and Well-being",
        description: "Ensure healthy lives and promote well-being for all at all ages.",
        color: "#4C9F38",
    },
    {
        number: 4,
        title: "Quality Education",
        description: "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.",
        color: "#C5192D",
    },
    {
        number: 5,
        title: "Gender Equality",
        description: "Achieve gender equality and empower all women and girls.",
        color: "#FF3A21",
    },
    {
        number: 6,
        title: "Clean Water and Sanitation",
        description: "Ensure availability and sustainable management of water and sanitation for all.",
        color: "#26BDE2",
    },
    {
        number: 7,
        title: "Affordable and Clean Energy",
        description: "Ensure access to affordable, reliable, sustainable and modern energy for all.",
        color: "#FCC30B",
    },
    {
        number: 8,
        title: "Decent Work and Economic Growth",
        description: "Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work for all.",
        color: "#A21942",
    },
    {
        number: 9,
        title: "Industry, Innovation and Infrastructure",
        description: "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.",
        color: "#FD6925",
    },
    {
        number: 10,
        title: "Reduced Inequalities",
        description: "Reduce inequality within and among countries.",
        color: "#DD1367",
    },
    {
        number: 11,
        title: "Sustainable Cities and Communities",
        description: "Make cities and human settlements inclusive, safe, resilient and sustainable.",
        color: "#FD9D24",
    },
    {
        number: 12,
        title: "Responsible Consumption and Production",
        description: "Ensure sustainable consumption and production patterns.",
        color: "#BF8B2E",
    },
    {
        number: 13,
        title: "Climate Action",
        description: "Take urgent action to combat climate change and its impacts.",
        color: "#3F7E44",
    },
    {
        number: 14,
        title: "Life Below Water",
        description: "Conserve and sustainably use the oceans, seas and marine resources for sustainable development.",
        color: "#0A97D9",
    },
    {
        number: 15,
        title: "Life on Land",
        description: "Protect, restore and promote sustainable use of terrestrial ecosystems, sustainably manage forests, combat desertification, and halt and reverse land degradation and halt biodiversity loss.",
        color: "#56C02B",
    },
    {
        number: 16,
        title: "Peace, Justice and Strong Institutions",
        description: "Promote peaceful and inclusive societies for sustainable development, provide access to justice for all and build effective, accountable and inclusive institutions at all levels.",
        color: "#00689D",
    },
    {
        number: 17,
        title: "Partnerships for the Goals",
        description: "Strengthen the means of implementation and revitalize the Global Partnership for Sustainable Development.",
        color: "#19486A",
    },
    {
        number: '',
        title: "Global Leadership for a Sustainable Future",
        description: "Sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs.",
        color: "#26BDE2",
    }
];

const iconSrc = (goal: Goal) => {
    if (goal.number === 18 || goal.number === "" || goal.number === "18") {
        return encodeURI(`${ICON_DIR}/SDG 18. logo (links to sdgs.un.org).svg`);
    }
    return encodeURI(`${ICON_DIR}/SDG ${goal.number} · ${goal.title}.svg`);
};

export default function SustainableGoals() {
    return (

        <section className="bg-[#0B1F44] py-12 md:py-24">
        <div className="container-page flex flex-col gap-12">

            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                <div className="flex flex-col gap-4 items-start">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-[2px] bg-[#FFC107]"></div>
                        <p className="text-sm text-[#FFC107] font-medium uppercase">Focus areas</p>
                    </div>
                    <h3 className="text-[30px] leading-[38px] sm:text-4xl lg:text-[44px] lg:leading-normal text-white font-montserrat font-bold">Aligned with the 17 Sustainable Development Goals</h3>
                </div>

                <p className="max-w-[420px] text-base text-white/72">WSF 2027 brings young leaders together around the global goals adopted by all UN
                    Member States in 2015 — from climate action to quality education and partnerships.</p>
            </div>
            {/* w-full: auto margins would otherwise shrink-wrap this and collapse the % card widths */}
            {/* 6 per row from lg: 18 cards = 3 full rows. xl: fixed 184px cards spaced evenly across 1200px (19.2px gaps) */}
            <div className="mx-auto flex w-full flex-wrap justify-center gap-4 lg:gap-x-4 lg:gap-y-6 xl:justify-between">
                {goals.map((goal) => (
                    <FlipCard key={goal?.number || ''} goal={goal} />
                ))}
            </div>
            </div>

        </section>
    )
}

function FlipCard({ goal }: { goal: Goal }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            aria-label={`Goal ${goal?.number}: ${goal.title}`}
            className="
        group aspect-square cursor-pointer text-left [perspective:1000px] focus-visible:outline-none
        w-[calc((100%-16px)/2)] sm:w-[calc((100%-32px)/3)] md:w-[calc((100%-48px)/4)] lg:w-[calc((100%-80px)/6)] xl:w-[184px]
      "
        >
            <div
                className={`
          relative h-full w-full rounded-xl
          shadow-[0_10px_30px_rgba(11,31,68,0.12)]
          transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)]
          [transform-style:preserve-3d]
          group-hover:[transform:rotateY(180deg)]
          group-focus-visible:ring-4 group-focus-visible:ring-[#FFC107]
          ${flipped ? "[transform:rotateY(180deg)]" : ""}
        `}
            >
                {/* Front Side */}
                <div className="absolute inset-0 overflow-hidden rounded-xl [backface-visibility:hidden]">
                    <Image
                        src={iconSrc(goal)}
                        alt={goal.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 184px"
                    />
                </div>

                {/* Back Side */}
                <div
                    className="
            absolute inset-0 flex flex-col gap-1.5 overflow-y-auto rounded-xl
            p-3 text-white [scrollbar-width:none]
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
          "
                    style={{ backgroundColor: goal.color }}
                >
                    <div className="flex items-center gap-2">
                        <span className="font-montserrat text-2xl font-bold leading-none opacity-90">
                            {String(goal.number).padStart(2, "")}
                        </span>
                        <h3 className="font-montserrat text-xs font-bold uppercase leading-[14px]">
                            {goal.title}
                        </h3>
                    </div>
                    <div className="h-[2px] w-8 shrink-0 bg-white/70" />
                    <p className="text-xs leading-[18px] text-white/95">
                        {goal.description}
                    </p>
                </div>
            </div>
        </button>
    );
}

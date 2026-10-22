"use client"
import { useState } from "react";

type FAQ = {
    question: string;
    answer: string;
};

const faqs: FAQ[] = [
    {
        question: "What is Next.js?",
        answer:
            "Next.js is a React framework used to build modern web applications.",
    },
    {
        question: "What is Tailwind CSS?",
        answer:
            "Tailwind CSS is a utility-first CSS framework for styling web pages.",
    },
    {
        question: "Is Next.js good for SEO?",
        answer:
            "Yes, Next.js supports server-side rendering and static generation, which can help with SEO.",
    },
    {
        question: "What is Next.js?",
        answer:
            "Next.js is a React framework used to build modern web applications.",
    },
    {
        question: "What is Tailwind CSS?",
        answer:
            "Tailwind CSS is a utility-first CSS framework for styling web pages.",
    },
    {
        question: "Is Next.js good for SEO?",
        answer:
            "Yes, Next.js supports server-side rendering and static generation, which can help with SEO.",
    },
    {
        question: "What is Next.js?",
        answer:
            "Next.js is a React framework used to build modern web applications.",
    },
    {
        question: "What is Tailwind CSS?",
        answer:
            "Tailwind CSS is a utility-first CSS framework for styling web pages.",
    },
    {
        question: "Is Next.js good for SEO?",
        answer:
            "Yes, Next.js supports server-side rendering and static generation, which can help with SEO.",
    },
    {
        question: "What is Next.js?",
        answer:
            "Next.js is a React framework used to build modern web applications.",
    },
    {
        question: "What is Tailwind CSS?",
        answer:
            "Tailwind CSS is a utility-first CSS framework for styling web pages.",
    },
    {
        question: "Is Next.js good for SEO?",
        answer:
            "Yes, Next.js supports server-side rendering and static generation, which can help with SEO.",
    },
    {
        question: "What is Next.js?",
        answer:
            "Next.js is a React framework used to build modern web applications.",
    },
    {
        question: "What is Tailwind CSS?",
        answer:
            "Tailwind CSS is a utility-first CSS framework for styling web pages.",
    },
    {
        question: "Is Next.js good for SEO?",
        answer:
            "Yes, Next.js supports server-side rendering and static generation, which can help with SEO.",
    },
    {
        question: "What is Next.js?",
        answer:
            "Next.js is a React framework used to build modern web applications.",
    },
    {
        question: "What is Tailwind CSS?",
        answer:
            "Tailwind CSS is a utility-first CSS framework for styling web pages.",
    },
    {
        question: "Is Next.js good for SEO?",
        answer:
            "Yes, Next.js supports server-side rendering and static generation, which can help with SEO.",
    },
];

export default function Faqs() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-16 lg:py-24">
        <div className="container-page flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
            <div className="flex flex-col items-start gap-4 w-full lg:w-[30%] lg:sticky lg:top-32 lg:self-start">
                <div className="flex items-center text-sm font-medium text-[#0B1F44]">
                    <span className="inline-block w-[96px] h-[2px] bg-[var(--color-yellow-700)] mr-3"></span>
                    FAQ
                </div>
                <h2 className="text-[32px] leading-10 lg:text-[44px] lg:leading-normal font-bold text-[#0B1F44] font-montserrat">Frequently Asked Questions</h2>
                <p className="font-normal text-sm text-[#6B7280]">Quick answers about taking part in the World Sustainability Forum 2027.</p>
            </div>

            <div className="w-full lg:w-[70%]">
                {faqs.map((faq, index) => {
                    const isActive = activeIndex === index;
                    const showDivider =
                        !isActive && index !== (activeIndex ?? -1) - 1 && index !== faqs.length - 1;
                    return (
                        <div
                            key={index}
                            className={`${isActive ? "bg-[#0B1F44] px-6 py-6 " : "py-5 px-2 bg-transparent hover:bg-[#13306F]"} ${showDivider ? "border-b border-[#D1D5DB]" : "border-b border-transparent"} flex flex-col 
                            items-start gap-3 transition-colors   hover:text-white text-[#0B1F44] `}
                        >
                            <button
                                type="button"
                                onClick={() => toggleFAQ(index)}
                                aria-expanded={isActive}
                                className={`${isActive ? "text-white" : ""} flex justify-between items-center w-full text-left text-sm font-medium cursor-pointer`}
                            >
                                {faq.question}
                                <span className={`${isActive ? "text-[#FFC107]" : ""} text-xl`}>
                                    {isActive ? "−" : "+"}
                                </span>
                            </button>
                            {isActive && (
                                <div className="text-white/80 text-sm font-normal">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
        </section>
    );
}

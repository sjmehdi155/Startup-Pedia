"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";

const faqs = [
    {
        question: "Is it paid to list a startup on StartPedia?",
        answer: "Initially, listing your startup on Startup Pedia is free. However, we offer premium placement and featured listings for a small fee."
    },
    {
        question: "How much time does StartupPedia takes to list a Startup after receiving all the details?",
        answer: "Usually, it takes 2-3 business days to review and approve your listing once we have all the required information."
    },
    {
        question: "Does a Startup need to be registered in order to list it on StartupPedia?",
        answer: "While preferred, we also list early-stage startups that are in the process of registration, provided they have a valid business concept and team."
    }
];

export const MarketplaceFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-20 bg-white">
            <Container className="max-w-4xl">
                <h2 className="text-3xl font-bold text-[#113768] mb-12">FAQ's</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-slate-100">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full py-6 flex items-center justify-between text-left hover:text-[#113768] transition-colors"
                            >
                                <span className="font-medium text-slate-800">{faq.question}</span>
                                {openIndex === index ? (
                                    <Minus className="w-5 h-5 text-slate-400" />
                                ) : (
                                    <Plus className="w-5 h-5 text-slate-400" />
                                )}
                            </button>
                            {openIndex === index && (
                                <div className="pb-6 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <p className="mt-12 text-sm text-center text-slate-600 font-bold">
                    Note: Get more queries regarding listing your Startup on our Platform. WhatsApp Us Now at 7250356435
                </p>
            </Container>
        </section>
    );
};

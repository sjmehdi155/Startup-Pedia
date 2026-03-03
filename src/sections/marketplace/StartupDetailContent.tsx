"use client";

import { Container } from "@/components/ui/Container";

interface Startup {
    fullDescription: string;
    registeredName: string;
    founder: string;
    website: string;
    email: string;
    hq: string;
    model: string;
    incDate: string;
    employees: string;
    name: string;
}

export const StartupDetailContent = ({ startup }: { startup: Startup }) => {
    const infoItems = [
        { label: "Company's Registered Name", value: startup.registeredName },
        { label: "Founder's Name", value: startup.founder },
        { label: "Website Link", value: startup.website, isLink: true },
        { label: "Primary Email Address", value: startup.email },
        { label: "Company's Headquarters", value: startup.hq },
        { label: "Business Model", value: startup.model },
        { label: "Incorporated Date", value: startup.incDate },
        { label: "No. of employees", value: startup.employees },
    ];

    return (
        <section className="py-12 bg-white">
            <Container>
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="w-full lg:w-2/3 space-y-12">
                        {/* Description */}
                        <div>
                            <h2 className="text-2xl font-bold text-[#113768] mb-6">{startup.name}</h2>
                            <div className="prose prose-slate max-w-none">
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    {startup.fullDescription}
                                </p>
                            </div>
                        </div>

                        {/* Info Table */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                {infoItems.map((item) => (
                                    <div key={item.label} className="flex flex-col gap-1 border-b border-slate-200 pb-4">
                                        <span className="text-sm font-bold text-slate-900">{item.label}</span>
                                        {item.isLink ? (
                                            <a href={item.value} target="_blank" rel="noopener noreferrer" className="text-sm text-[#00B3DF] hover:underline">
                                                {item.value}
                                            </a>
                                        ) : (
                                            <span className="text-sm text-slate-600 font-medium">{item.value}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface Opening {
    id: string;
    title: string;
    location: string;
    type: string;
    color: string;
}

const openings: Opening[] = [
    {
        id: "1",
        title: "Content Writer Intern",
        location: "Delhi/NCR, Ghaziabad, UP & Noida",
        type: "Full Time / Hybrid / Min. 1-2 Years",
        color: "bg-[#FFD54F]"
    },
    {
        id: "2",
        title: "Graphic Designer Intern",
        location: "Delhi/NCR, Ghaziabad, UP & Noida",
        type: "Full Time / Hybrid / Min. 1-2 Years",
        color: "bg-[#FF8A65]"
    },
    {
        id: "3",
        title: "Social Media Management Intern",
        location: "Delhi/NCR, Ghaziabad, UP & Noida",
        type: "Full Time / Hybrid / Min. 1-3 Years",
        color: "bg-[#CE93D8]"
    }
];

export const CurrentOpenings = () => {
    return (
        <section className="py-20 bg-[#113768] text-white">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-[36px] font-bold">Current Openings</h2>
                </div>

                <div className="max-w-[900px] mx-auto space-y-8">
                    {openings.map((job) => (
                        <div key={job.id} className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10 last:border-0">
                            <div className="flex items-center gap-6 w-full md:w-auto">
                                <div className={`w-12 h-12 rounded-full ${job.color} flex-shrink-0`} />
                                <div>
                                    <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                                    <p className="text-white/60 text-sm">{job.location}</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-8 w-full md:w-auto">
                                <p className="text-white/80 text-sm italic">{job.type}</p>
                                <Button className="bg-white text-[#113768] hover:bg-slate-100 rounded-none px-8 font-bold">
                                    View Details
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

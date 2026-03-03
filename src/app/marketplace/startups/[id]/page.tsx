"use client";

import { useParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { StartupDetailHero } from "@/sections/marketplace/StartupDetailHero";
import { StartupDetailContent } from "@/sections/marketplace/StartupDetailContent";
import { StartupDetailSidebar } from "@/sections/marketplace/StartupDetailSidebar";
import { StartupComments } from "@/sections/marketplace/StartupComments";
import startupsData from "@/data/startups.json";

export default function StartupDetailPage() {
    const params = useParams();
    const startupId = params.id as string;

    const startup = startupsData.find(s => s.id === startupId) || startupsData[0];

    // For "Related Startups", we'll just show others from the same category or just slices
    const relatedStartups = startupsData
        .filter(s => s.id !== startupId)
        .slice(0, 4)
        .map(s => ({
            id: s.id,
            name: s.name,
            bio: s.bio,
            logo: s.logo || "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1974&auto=format&fit=crop",
            model: s.model
        }));

    return (
        <div className="flex flex-col bg-white">
            <StartupDetailHero startup={startup} />

            <section className="pb-24">
                <Container>
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Main Content Area */}
                        <div className="w-full lg:w-2/3">
                            <StartupDetailContent startup={startup as any} />

                            <div className="mt-16 pt-16 border-t border-slate-100">
                                <StartupComments />
                            </div>
                        </div>

                        {/* Sidebar Area */}
                        <aside className="w-full lg:w-1/3">
                            <StartupDetailSidebar startups={relatedStartups} />
                        </aside>
                    </div>
                </Container>
            </section>
        </div>
    );
}

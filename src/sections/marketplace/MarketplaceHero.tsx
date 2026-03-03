"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";

interface MarketplaceHeroProps {
    activeTab: "ADVERTISE" | "STARTUPS";
    onTabChange: (tab: "ADVERTISE" | "STARTUPS") => void;
}

export const MarketplaceHero = ({ activeTab, onTabChange }: MarketplaceHeroProps) => {
    return (
        <section className="relative overflow-hidden bg-white pt-32 pb-24">
            {/* Background Texture/Gradient */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-40">
                <Image
                    src="/images/Hero%20left.png"
                    alt="Background Gradient"
                    fill
                    className="object-cover object-left"
                    priority
                />
            </div>

            {/* Blue Blur Effect (Top Right) */}
            <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-[#BBDEFB] rounded-full blur-[100px] opacity-40 z-0 pointer-events-none" />

            <Container className="relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#113768] mb-8">
                            Marketplace
                        </h1>

                        {/* Tabs */}
                        <div className="flex items-center gap-8 border-b border-slate-200">
                            <button
                                onClick={() => onTabChange("ADVERTISE")}
                                className={`pb-4 text-sm font-bold tracking-widest transition-all duration-300 relative ${activeTab === "ADVERTISE" ? "text-[#113768]" : "text-slate-400 hover:text-slate-600"
                                    }`}
                            >
                                ADVERTISE
                                {activeTab === "ADVERTISE" && (
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-[#113768]" />
                                )}
                            </button>
                            <button
                                onClick={() => onTabChange("STARTUPS")}
                                className={`pb-4 text-sm font-bold tracking-widest transition-all duration-300 relative ${activeTab === "STARTUPS" ? "text-[#113768]" : "text-slate-400 hover:text-slate-600"
                                    }`}
                            >
                                STARTUPS
                                {activeTab === "STARTUPS" && (
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-[#113768]" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative w-full aspect-[4/3] max-w-[600px] ml-auto">
                            <Image
                                src={activeTab === "ADVERTISE" ? "/images/Advertise%20main.png" : "/images/Startups%20Main.png"}
                                alt="Marketplace Illustration"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

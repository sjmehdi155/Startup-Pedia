"use client";

import { useState } from "react";
import Image from "next/image";
import { MarketplaceHero } from "@/sections/marketplace/MarketplaceHero";
import { SocialStats } from "@/sections/marketplace/SocialStats";
import { AudienceDemographics } from "@/sections/marketplace/AudienceDemographics";
import { PostInsights } from "@/sections/marketplace/PostInsights";
import { StartupGrid } from "@/sections/marketplace/StartupGrid";
import { MarketplaceFAQ } from "@/sections/marketplace/MarketplaceFAQ";
import { Container } from "@/components/ui/Container";

export default function MarketplacePage() {
    const [activeTab, setActiveTab] = useState<"ADVERTISE" | "STARTUPS">("ADVERTISE");

    return (
        <div className="flex flex-col bg-white">
            <MarketplaceHero activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === "ADVERTISE" ? (
                <>
                    {/* Advertise Content */}
                    <div className="bg-white py-12 border-b border-slate-100">
                        <Container className="text-center">
                            <h2 className="text-3xl font-bold text-[#113768] mb-4 max-w-2xl mx-auto">
                                Reach out to 1000s of aspiring entrepreneurs, startup founders and 100s of investors
                            </h2>
                        </Container>
                    </div>

                    <SocialStats />
                    <AudienceDemographics />

                    <div className="py-16 bg-white">
                        <Container>
                            <h2 className="text-3xl font-bold text-[#113768] mb-12">We let our Results speak!</h2>
                            <PostInsights platform="Instagram" />
                            <div className="h-16" />
                            <PostInsights platform="Linkedin" />
                        </Container>
                    </div>

                    {/* Benefits Section & Form placeholder */}
                    <div className="bg-slate-50 py-20">
                        <Container>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                                <div>
                                    <h3 className="text-2xl font-bold text-[#113768] mb-4">Benefits of working with us</h3>
                                    <div className="space-y-8">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <div className="w-6 h-6 bg-blue-600 rounded-full" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800">We work together</h4>
                                                <p className="text-slate-600 text-sm">StartupPedia holds pride in having a reach across millions of users and small to medium businesses out bio who are fueling our economy.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <div className="w-6 h-6 bg-blue-600 rounded-full" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800">Quality Content</h4>
                                                <p className="text-slate-600 text-sm">By educational learning and rendering real-time agile business solutions, the professional team will modify learning from industry experience reports.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative h-[300px]">
                                    <div className="absolute inset-0 bg-blue-50 rounded-2xl flex items-center justify-center">
                                        {/* Placeholder for the illustration in the screenshot */}
                                        <span className="text-slate-400">Benefits Illustration</span>
                                    </div>
                                </div>
                            </div>

                            <div className="max-w-3xl mx-auto text-center">
                                <h3 className="text-2xl font-bold text-[#113768] mb-8">Happy to help you!</h3>
                                <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" placeholder="Name" className="p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768]" />
                                    <input type="email" placeholder="Email" className="p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768]" />
                                    <input type="text" placeholder="Phone" className="p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768]" />
                                    <input type="text" placeholder="Company Name" className="p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768]" />
                                    <select className="p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768] col-span-1 md:col-span-2">
                                        <option>Reason (optional)</option>
                                    </select>
                                    <textarea placeholder="How are you associated with the company?" className="p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768] col-span-1 md:col-span-2 h-32"></textarea>
                                    <div className="col-span-1 md:col-span-2 flex justify-center mt-4">
                                        <button className="bg-[#113768] text-white px-12 py-3 rounded-md font-bold hover:bg-[#0d2a50] transition-colors">
                                            SUBMIT NOW
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </Container>
                    </div>
                </>
            ) : (
                <>
                    {/* Startups Content */}
                    <div className="bg-white py-16">
                        <Container className="text-center">
                            <h2 className="text-3xl font-bold text-[#113768] mb-8 max-w-3xl mx-auto">
                                List your startups and get noticed by 100s of startup founders & Angel investors
                            </h2>

                            <div className="flex flex-col items-center gap-8">
                                <button className="bg-[#113768] text-white px-8 py-3 rounded-md font-bold hover:bg-[#0d2a50] transition-colors">
                                    List Your Startups
                                </button>

                                <div className="relative w-full max-w-2xl h-[300px] mt-8">
                                    <Image
                                        src="/images/Startups%20sub%201.png"
                                        alt="Startups Sub Illustration"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </Container>
                    </div>

                    <StartupGrid />
                    <MarketplaceFAQ />
                </>
            )}
        </div>
    );
}

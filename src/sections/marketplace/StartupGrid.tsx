"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import startupsData from "@/data/startups.json";

export const StartupGrid = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const startups = startupsData;

    return (
        <section className="py-16 bg-white">
            <Container>
                <h2 className="text-2xl font-bold text-[#113768] text-center mb-12">Featured Startups</h2>

                {/* Search & Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-4xl mx-auto">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            placeholder="Search Startups..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113768] text-sm"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    </div>
                    <button className="bg-[#113768] text-white p-3 rounded-lg flex items-center justify-center">
                        <Search className="w-5 h-5" />
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {startups.map((startup) => (
                        <Link
                            key={startup.id}
                            href={`/marketplace/startups/${startup.id}`}
                            className="bg-[#113768] rounded-2xl overflow-hidden shadow-lg hover:translate-y-[-4px] transition-all duration-300"
                        >
                            <div className="p-6">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="bg-white px-3 py-1 rounded text-[10px] font-bold text-[#113768] flex items-center gap-1">
                                        {/* Placeholder for small logo icons if any */}
                                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                                        Finideas
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-white/80">
                                        <User className="w-3 h-3" />
                                        {startup.model}
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 text-[10px] text-white/80 mb-2">
                                    <div className="w-1 h-1 bg-white rounded-full" />
                                    {startup.founder}
                                </div>
                                <div className="flex items-center gap-3 text-[10px] text-white/80 mb-6">
                                    <div className="w-1 h-1 bg-white rounded-full" />
                                    {startup.founder}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{startup.name}</h3>
                                <p className="text-white/70 text-sm mb-4 line-clamp-2">
                                    {startup.bio}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="flex justify-center mt-12">
                    <button className="bg-[#113768] text-white px-8 py-3 rounded-md font-bold hover:bg-[#0d2a50] transition-colors">
                        View More
                    </button>
                </div>
            </Container>
        </section>
    );
};

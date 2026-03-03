"use client";

import Image from "next/image";
import Link from "next/link";
import { User, ChevronRight } from "lucide-react";

interface RelatedStartup {
    id: string;
    name: string;
    bio: string;
    logo: string;
    model: string;
}

export const StartupDetailSidebar = ({ startups }: { startups: RelatedStartup[] }) => {
    return (
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#113768] mb-8">Related Startups</h3>

            <div className="space-y-8">
                {startups.map((startup) => (
                    <Link
                        key={startup.id}
                        href={`/marketplace/startups/${startup.id}`}
                        className="flex gap-4 group"
                    >
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-100 bg-slate-50 flex-shrink-0">
                            <Image
                                src={startup.logo}
                                alt={startup.name}
                                fill
                                className="object-contain p-2 group-hover:scale-105 transition-transform"
                            />
                        </div>
                        <div className="flex-grow min-w-0">
                            <div className="flex items-center justify-between mb-1">
                                <h4 className="text-sm font-bold text-slate-900 truncate group-hover:text-[#113768] transition-colors">
                                    {startup.name}
                                </h4>
                                <div className="flex items-center gap-1 text-[10px] text-[#00B3DF] font-bold">
                                    <User className="w-3 h-3" />
                                    {startup.model}
                                </div>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mb-2">
                                {startup.bio}
                            </p>
                            <div className="flex items-center gap-4 text-[10px] text-slate-400">
                                <span className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                                    {startup.name}
                                </span>
                                <span className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                                    {startup.name}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <button className="w-full mt-8 py-3 text-sm font-bold text-[#113768] hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                View All Startups <ChevronRight className="w-4 h-4" />
            </button>
        </div>
    );
};

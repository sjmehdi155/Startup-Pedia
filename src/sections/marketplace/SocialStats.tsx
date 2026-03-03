"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";

const stats = [
    {
        platform: "Instagram",
        icon: "https://cdn-icons-png.flaticon.com/512/174/174855.png",
        followers: "372.4K",
        subtext: "Followers"
    },
    {
        platform: "YouTube",
        icon: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
        followers: "15.5K",
        subtext: "Subscribers"
    },
    {
        platform: "Facebook",
        icon: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
        followers: "2.7K",
        subtext: "Followers"
    },
    {
        platform: "LinkedIn",
        icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
        followers: "27.3K",
        subtext: "Followers"
    }
];

export const SocialStats = () => {
    return (
        <section className="py-12 bg-white">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <div key={stat.platform} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 relative">
                                <Image
                                    src={stat.icon}
                                    alt={stat.platform}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-800">{stat.followers}</h3>
                                <p className="text-slate-400 text-sm">{stat.subtext}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

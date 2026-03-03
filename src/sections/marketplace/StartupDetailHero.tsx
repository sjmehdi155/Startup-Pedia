"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ChevronRight, Facebook, Twitter, Linkedin, ExternalLink } from "lucide-react";

interface Startup {
    id: string;
    name: string;
    tagline: string;
    category: string;
    logo: string;
    website: string;
}

export const StartupDetailHero = ({ startup }: { startup: Startup }) => {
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
                    <div className="w-full lg:w-1/2 order-2 lg:order-1">
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-4">
                            <Link href="/marketplace" className="hover:text-[#113768] transition-colors">Marketplace</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-[#113768]">{startup.name}</span>
                        </div>

                        <h1 className="text-[48px] font-bold text-[#113768] leading-[1.2] mb-6">
                            {startup.name}
                        </h1>
                        <p className="text-xl text-slate-600 mb-6 font-medium">
                            {startup.tagline}
                        </p>

                        <div className="flex flex-wrap items-center gap-6 mb-8">
                            <div className="flex items-center gap-2 text-[#00B3DF] font-bold">
                                <div className="w-2 h-2 bg-[#00B3DF] rounded-full" />
                                {startup.category}
                            </div>

                            <div className="flex items-center gap-3">
                                <Link href="#" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                                    <Facebook className="w-4 h-4" />
                                </Link>
                                <Link href="#" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition-all">
                                    <Twitter className="w-4 h-4" />
                                </Link>
                                <Link href="#" className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 hover:bg-blue-700 hover:text-white transition-all">
                                    <Linkedin className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        <Link
                            href={startup.website}
                            target="_blank"
                            className="inline-flex items-center gap-2 bg-[#113768] text-white px-8 py-3 rounded-md font-bold hover:bg-[#0d2a50] transition-colors"
                        >
                            Visit <ExternalLink className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Logo/Main Image */}
                    <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
                        <div className="relative w-full aspect-[4/3] max-w-[600px] ml-auto rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                            <Image
                                src={startup.logo}
                                alt={startup.name}
                                fill
                                className="object-contain p-8"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

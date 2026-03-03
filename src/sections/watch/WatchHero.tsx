import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Youtube } from "lucide-react";

export const WatchHero = () => {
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
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-4">
                            <Link href="/" className="hover:text-[#113768] transition-colors">Home</Link>
                            <span>/</span>
                            <span className="text-[#113768]">Watch</span>
                        </div>

                        <h1 className="text-[48px] font-bold text-[#113768] leading-[1.2] mb-6">
                            Watch
                        </h1>

                        <Button className="bg-[#113768] hover:bg-blue-900 text-white rounded-none px-8 py-6 font-bold flex items-center gap-2">
                            <Youtube size={20} /> Subscribe to our channel
                        </Button>
                    </div>

                    {/* Image Area */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative w-full aspect-[4/3] max-w-[600px] ml-auto">
                            <Image
                                src="/images/Watch.png"
                                alt="Watch"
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

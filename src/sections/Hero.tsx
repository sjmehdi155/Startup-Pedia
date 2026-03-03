import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-white min-h-screen flex items-center pt-24">
            {/* Background Gradient Left */}
            <div className="absolute top-0 left-0 w-full md:w-[60%] h-full z-0 pointer-events-none opacity-60">
                <Image
                    src="/images/Hero left.png"
                    alt="Background Gradient"
                    fill
                    className="object-cover object-left"
                    priority
                />
            </div>

            <Container className="relative z-10 w-full pb-20 mt-10">
                <div className="w-full max-w-[800px] relative z-10 pl-4 lg:pl-0">
                    <h1 className="text-[48px] font-bold text-[#113768] leading-[1.15] tracking-tight">
                        Pedia for Worldwide <br />
                        <span className="text-[#000000] font-[700]">Startups</span> Information that <br />
                        brings you at ease
                    </h1>
                    <p className="text-[#000000] text-lg sm:text-xl max-w-[765px] leading-relaxed pt-2 font-medium">
                        All about Startups, SMBs and MSMEs Pedia for Worldwide Startups
                        Information that brings you at ease
                    </p>
                    <div className="flex flex-wrap gap-4 pt-6">
                        <Button size="lg" className="px-10 py-6 text-sm font-bold tracking-wide bg-[#113768] hover:bg-blue-900 border-2 border-[#113768] text-white rounded-none">
                            Learn
                        </Button>
                        <Button size="lg" className="px-10 py-6 text-sm font-bold tracking-wide bg-[#8FA3B5] hover:bg-slate-500 text-white rounded-none border-none">
                            Explore more
                        </Button>
                    </div>
                </div>
            </Container>

            {/* Illustration positioned absolute to top right corner, extending behind header */}
            <div className="absolute top-0 right-0 w-[50%] lg:w-[45%] h-full z-0 pointer-events-none">
                <div className="relative w-full h-full max-w-[800px] ml-auto -top-6">
                    <Image
                        src="/images/Hero.png"
                        alt="Startup Illustration"
                        fill
                        className="object-contain object-top object-right"
                        priority
                    />
                </div>
            </div>
        </section>
    );
};

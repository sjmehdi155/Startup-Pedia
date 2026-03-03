import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const AboutHero = () => {
    return (
        <section className="relative overflow-hidden bg-white pt-32 pb-24">
            {/* Background Texture/Gradient */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-40">
                <Image
                    src="/images/Hero left.png"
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
                            <span className="text-[#113768]">About Us</span>
                        </div>

                        <h1 className="text-[48px] font-bold text-[#113768] leading-[1.2] mb-6">
                            About Us
                        </h1>
                    </div>

                    {/* Image Area */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative w-full aspect-[4/3] max-w-[600px] ml-auto">
                            <Image
                                src="/images/About%20Us%20Main.png"
                                alt="About Us"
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

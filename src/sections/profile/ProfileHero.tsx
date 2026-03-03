import Image from "next/image";
import { Container } from "@/components/ui/Container";

type MainTab = "personal" | "startup" | "courses";
type SubTab = "basic" | "details";

interface ProfileHeroProps {
    activeMainTab: MainTab;
    activeSubTab: SubTab;
    onMainTabChange: (tab: MainTab) => void;
}

const heroImages: Record<MainTab, Record<SubTab, string>> = {
    personal: {
        basic: "/images/Personal%20Information%20main%20(1).png",
        details: "/images/Personal%20details%20main.png",
    },
    startup: {
        basic: "/images/Startup%20info%20main.png",
        details: "/images/Startup%20info%20main.png",
    },
    courses: {
        basic: "/images/my%20courses%20main.png",
        details: "/images/my%20courses%20main.png",
    },
};

export const ProfileHero = ({ activeMainTab, activeSubTab, onMainTabChange }: ProfileHeroProps) => {
    const heroImage = heroImages[activeMainTab][activeSubTab];

    const tabs: { key: MainTab; label: string }[] = [
        { key: "personal", label: "Personal Information" },
        { key: "startup", label: "Startup Information" },
        { key: "courses", label: "My Courses" },
    ];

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
                        <h1 className="text-[48px] font-bold text-[#113768] leading-[1.2] mb-8">
                            My Profile
                        </h1>

                        <div className="flex flex-wrap gap-8 border-b border-gray-200">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => onMainTabChange(tab.key)}
                                    className={`pb-4 text-sm font-bold uppercase tracking-wider transition-colors ${activeMainTab === tab.key
                                        ? "text-[#113768] border-b-4 border-[#113768]"
                                        : "text-[#94A3B8] hover:text-[#113768]"
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative w-full aspect-[4/3] max-w-[600px] ml-auto">
                            <Image
                                src={heroImage}
                                alt="Profile Illustration"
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

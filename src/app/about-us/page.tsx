import { AboutHero } from "@/sections/about/AboutHero";
import { WhatWeAreDoing } from "@/sections/about/WhatWeAreDoing";
import { CoreValues } from "@/sections/about/CoreValues";
import { JoinTeam } from "@/sections/about/JoinTeam";
import { CurrentOpenings } from "@/sections/about/CurrentOpenings";
import { ContactSection } from "@/sections/about/ContactSection";

export default function AboutUsPage() {
    return (
        <div className="flex flex-col bg-white">
            <AboutHero />
            <WhatWeAreDoing />
            <CoreValues />
            <JoinTeam />
            <CurrentOpenings />
            <ContactSection />
        </div>
    );
}

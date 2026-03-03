"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ProfileHero } from "@/sections/profile/ProfileHero";
import { PersonalInfoForm } from "@/sections/profile/PersonalInfoForm";
import { StartupInfoForm } from "@/sections/profile/StartupInfoForm";
import { MyCoursesSection } from "@/sections/profile/MyCoursesSection";
import { useAuth } from "@/context/AuthContext";

type MainTab = "personal" | "startup" | "courses";
type SubTab = "basic" | "details";

export default function ProfilePage() {
    const [activeMainTab, setActiveMainTab] = useState<MainTab>("personal");
    const [activeSubTab, setActiveSubTab] = useState<SubTab>("basic");
    const { isLoggedIn } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn) {
            router.push("/signin");
        }
    }, [isLoggedIn, router]);

    const handleMainTabChange = (tab: MainTab) => {
        setActiveMainTab(tab);
        setActiveSubTab("basic");
    };

    if (!isLoggedIn) {
        return null;
    }

    return (
        <div className="bg-white">
            <ProfileHero
                activeMainTab={activeMainTab}
                activeSubTab={activeSubTab}
                onMainTabChange={handleMainTabChange}
            />

            {activeMainTab === "personal" && (
                <PersonalInfoForm activeSubTab={activeSubTab} onSubTabChange={setActiveSubTab} />
            )}

            {activeMainTab === "startup" && (
                <StartupInfoForm />
            )}

            {activeMainTab === "courses" && (
                <MyCoursesSection />
            )}
        </div>
    );
}

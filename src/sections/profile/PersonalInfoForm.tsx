"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

interface PersonalInfoFormProps {
    activeSubTab: "basic" | "details";
    onSubTabChange: (tab: "basic" | "details") => void;
}

const inputClass = "w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#113768] text-gray-700 placeholder:text-gray-400";

export const PersonalInfoForm = ({ activeSubTab, onSubTabChange }: PersonalInfoFormProps) => {
    const { logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push("/");
    };

    return (
        <section className="py-20 bg-white">
            <Container>
                <div className="text-center mb-12">
                    <h2 className="text-[32px] font-bold text-[#113768] uppercase tracking-wider">
                        Personal Information
                    </h2>
                </div>

                {/* Sub Tabs */}
                <div className="flex justify-center mb-16">
                    <div className="flex bg-[#F1F5F9] rounded-lg p-1">
                        <button
                            onClick={() => onSubTabChange("basic")}
                            className={`px-8 py-2 text-sm font-bold rounded-md transition-colors ${activeSubTab === "basic"
                                ? "bg-[#113768] text-white"
                                : "text-[#113768] hover:bg-white/50"
                                }`}
                        >
                            Basic
                        </button>
                        <button
                            onClick={() => onSubTabChange("details")}
                            className={`px-8 py-2 text-sm font-bold rounded-md transition-colors ${activeSubTab === "details"
                                ? "bg-[#113768] text-white"
                                : "text-[#113768] hover:bg-white/50"
                                }`}
                        >
                            Details
                        </button>
                    </div>
                </div>

                {/* ========== BASIC TAB ========== */}
                {activeSubTab === "basic" && (
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        {/* Profile Image Upload */}
                        <div className="flex-shrink-0">
                            <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg overflow-hidden relative group cursor-pointer">
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white text-xs font-bold uppercase">Upload</span>
                                </div>
                            </div>
                        </div>

                        {/* Form Fields */}
                        <div className="flex-grow w-full max-w-3xl">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <input type="text" placeholder="User Name" className={inputClass} />
                                </div>
                                <div>
                                    <input type="text" placeholder="First Name" className={inputClass} />
                                </div>
                                <div>
                                    <input type="text" placeholder="Last Name" className={inputClass} />
                                </div>
                                <div className="md:col-span-2">
                                    <input type="email" placeholder="Email Address" className={inputClass} />
                                </div>
                                <div>
                                    <input type="password" placeholder="Password" className={inputClass} />
                                </div>
                                <div>
                                    <input type="text" placeholder="Mobile Number" className={inputClass} />
                                </div>
                            </div>

                            <div className="mt-12 flex justify-center">
                                <Button className="w-32 py-4 bg-[#113768] hover:bg-blue-900 text-white rounded-lg font-bold">
                                    Next
                                </Button>
                            </div>
                        </div>

                        {/* Side Illustration */}
                        <div className="flex-shrink-0 hidden xl:block w-72 h-72 relative">
                            <Image
                                src="/images/Personal%20Information%20sec.png"
                                alt="Information Illustration"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                )}

                {/* ========== DETAILS TAB ========== */}
                {activeSubTab === "details" && (
                    <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
                        {/* Form Fields */}
                        <div className="flex-grow w-full max-w-2xl">
                            <div className="space-y-6">
                                {/* Bio */}
                                <textarea
                                    placeholder="Bio"
                                    rows={4}
                                    className={`${inputClass} resize-none`}
                                />

                                {/* D.O.B & Qualification */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input type="text" placeholder="D.O.B" className={inputClass} />
                                    <input type="text" placeholder="Qualification" className={inputClass} />
                                </div>

                                {/* Address */}
                                <input type="text" placeholder="Address" className={inputClass} />

                                {/* City & State */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input type="text" placeholder="City" className={inputClass} />
                                    <input type="text" placeholder="State" className={inputClass} />
                                </div>

                                {/* Links Section */}
                                <div className="pt-6">
                                    <h3 className="text-lg font-bold text-[#113768] mb-6">Links</h3>
                                    <div className="space-y-4">
                                        <input type="url" placeholder="Facebook Link" className={inputClass} />
                                        <input type="url" placeholder="Linkedin Link" className={inputClass} />
                                        <input type="url" placeholder="Instagram Link" className={inputClass} />
                                        <input type="url" placeholder="Twitter Link" className={inputClass} />
                                    </div>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="mt-12 flex justify-center gap-4">
                                <Button
                                    variant="outline"
                                    className="w-32 py-4 border-[#113768] text-[#113768] rounded-lg font-bold hover:bg-slate-50"
                                >
                                    Cancel
                                </Button>
                                <Button className="w-40 py-4 bg-[#113768] hover:bg-blue-900 text-white rounded-lg font-bold">
                                    Save Changes
                                </Button>
                            </div>
                        </div>

                        {/* Side Illustration */}
                        <div className="flex-shrink-0 hidden xl:block w-80 h-96 relative mt-12">
                            <Image
                                src="/images/personal%20details%20sec.png"
                                alt="Details Illustration"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                )}

                {/* Logout Button */}
                <div className="mt-16 flex justify-center">
                    <Button
                        onClick={handleLogout}
                        className="w-44 py-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition-all duration-300"
                    >
                        Logout
                    </Button>
                </div>
            </Container>
        </section>
    );
};

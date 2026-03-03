"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const inputClass = "w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#113768] text-gray-700 placeholder:text-gray-400";

export const StartupInfoForm = () => {
    return (
        <section className="py-20 bg-white">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-[32px] font-bold text-[#113768] uppercase tracking-wider">
                        Startup Information
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
                    {/* Form Fields */}
                    <div className="flex-grow w-full max-w-2xl">
                        <div className="space-y-6">
                            {/* Company Name */}
                            <input type="text" placeholder="Company Name" className={inputClass} />

                            {/* Stage & Last Year Revenue */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input type="text" placeholder="Stage" className={inputClass} />
                                <input type="text" placeholder="Last Year Revenue" className={inputClass} />
                            </div>

                            {/* MRR */}
                            <input type="text" placeholder="MRR" className={inputClass} />

                            {/* Founded In & Investment */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input type="text" placeholder="Founded In" className={inputClass} />
                                <input type="text" placeholder="Investment" className={inputClass} />
                            </div>

                            {/* Location & Employees */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input type="text" placeholder="Location" className={inputClass} />
                                <input type="text" placeholder="Employees" className={inputClass} />
                            </div>

                            {/* Links Section */}
                            <div className="pt-6">
                                <h3 className="text-lg font-bold text-[#113768] mb-6">Links</h3>
                                <div className="space-y-4">
                                    <input type="url" placeholder="Website" className={inputClass} />
                                    <input type="text" placeholder="Primary" className={inputClass} />
                                    <input type="email" placeholder="Email" className={inputClass} />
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
                            src="/images/Startup%20info%20sec.png"
                            alt="Startup Info Illustration"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
};

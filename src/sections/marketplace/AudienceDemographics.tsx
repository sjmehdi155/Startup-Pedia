"use client";

import { Container } from "@/components/ui/Container";

export const AudienceDemographics = () => {
    return (
        <section className="py-16 bg-white">
            <Container>
                <h2 className="text-3xl font-bold text-[#113768] mb-12">Audience Demographics</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Gender Chart (Large Circle) */}
                    <div className="flex flex-col md:flex-row items-center gap-12 bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="#F0F9FF"
                                    strokeWidth="24"
                                    fill="transparent"
                                />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="#00B3DF"
                                    strokeWidth="24"
                                    fill="transparent"
                                    strokeDasharray="502.6"
                                    strokeDashoffset="60"
                                />
                            </svg>
                            <div className="absolute text-3xl font-black text-slate-800">88.4%</div>
                        </div>
                        <div className="flex-grow space-y-4">
                            <h3 className="text-xl font-bold text-slate-800">Location wise</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#00B3DF] rounded" />
                                    <span className="text-sm text-slate-600">88.4% India</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#113768] rounded" />
                                    <span className="text-sm text-slate-600">2.5% USA</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#0D47A1] rounded" />
                                    <span className="text-sm text-slate-600">2.5% UAE</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#01579B] rounded" />
                                    <span className="text-sm text-slate-600">1.1% Others</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Age Chart */}
                    <div className="flex flex-col md:flex-row items-center gap-12 bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="#F0F9FF"
                                    strokeWidth="24"
                                    fill="transparent"
                                />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="#00B3DF"
                                    strokeWidth="24"
                                    fill="transparent"
                                    strokeDasharray="502.6"
                                    strokeDashoffset="250"
                                />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="80"
                                    stroke="#113768"
                                    strokeWidth="24"
                                    fill="transparent"
                                    strokeDasharray="502.6"
                                    strokeDashoffset="450"
                                />
                            </svg>
                            <div className="absolute text-3xl font-black text-slate-800">49.7%</div>
                        </div>
                        <div className="flex-grow space-y-4">
                            <h3 className="text-xl font-bold text-slate-800">Age wise</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#00B3DF] rounded" />
                                    <span className="text-sm text-slate-600">49.7% 18-24</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#113768] rounded" />
                                    <span className="text-sm text-slate-600">42.1% 25-34</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#0D47A1] rounded" />
                                    <span className="text-sm text-slate-600">5.4% 35-44</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-4 h-4 bg-[#01579B] rounded" />
                                    <span className="text-sm text-slate-600">1.9% Others</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top Cities */}
                <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold text-slate-800 mb-8">Top Cities</h3>
                    <div className="space-y-6">
                        {[
                            { name: "Mumbai", percentage: 11.5 },
                            { name: "Bengaluru", percentage: 10.9 },
                            { name: "Delhi", percentage: 9.6 },
                            { name: "Hyderabad", percentage: 8.4 },
                            { name: "Kolkata", percentage: 3.7 },
                            { name: "Pune", percentage: 3.2 },
                            { name: "Chennai", percentage: 2.8 },
                            { name: "Ahmedabad", percentage: 2.4 }
                        ].map((city) => (
                            <div key={city.name} className="flex items-center gap-8">
                                <span className="w-24 text-sm font-medium text-slate-600">{city.name}</span>
                                <span className="w-12 text-sm text-slate-400">{city.percentage}%</span>
                                <div className="flex-grow h-2 bg-slate-50 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-[#00B3DF]"
                                        style={{ width: `${city.percentage * 5}%` }} // Scaling for visual representation
                                    />
                                </div>
                                <span className="w-12 text-right text-xs text-slate-400">100%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
};

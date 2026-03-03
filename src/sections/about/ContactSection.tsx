"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Mail, Phone, MapPin } from "lucide-react";

export const ContactSection = () => {
    return (
        <section className="py-24 bg-slate-50">
            <Container>
                <div className="bg-white rounded-[32px] shadow-xl overflow-hidden flex flex-col lg:flex-row">
                    {/* Left Side: Contact Info & Map */}
                    <div className="w-full lg:w-[40%] bg-[#113768] p-10 lg:p-14 text-white relative">
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
                            <p className="text-white/70 mb-12">Say something to start a live chat!</p>

                            <div className="space-y-8 mb-16">
                                <div className="flex items-center gap-6">
                                    <Phone className="w-6 h-6 text-white/80" />
                                    <span className="text-lg">+91 0000000000</span>
                                </div>
                                <div className="flex items-center gap-6">
                                    <Mail className="w-6 h-6 text-white/80" />
                                    <span className="text-lg">demo@gmail.com</span>
                                </div>
                                <div className="flex items-start gap-6">
                                    <MapPin className="w-6 h-6 text-white/80 mt-1" />
                                    <span className="text-lg">Noida Sector 2, Uttar Pradesh, 201301</span>
                                </div>
                            </div>

                            {/* Dummy Map Area */}
                            <div className="w-full aspect-video bg-slate-200/20 rounded-2xl overflow-hidden relative border border-white/10">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Image
                                        src="https://via.placeholder.com/600x400/1e293b/64748b?text=Map+Location"
                                        alt="Map"
                                        fill
                                        className="object-cover opacity-50"
                                    />
                                    <div className="relative z-10 flex flex-col items-center">
                                        <MapPin className="w-8 h-8 text-red-500 fill-red-500" />
                                        <div className="bg-white text-slate-900 px-3 py-1 rounded-lg text-xs font-bold mt-2 shadow-lg">
                                            Startup Pedia
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Circles */}
                        <div className="absolute bottom-[-50px] right-[-50px] w-48 h-48 bg-white/5 rounded-full" />
                        <div className="absolute bottom-[20px] right-[20px] w-24 h-24 bg-white/10 rounded-full" />
                    </div>

                    {/* Right Side: Contact Form */}
                    <div className="w-full lg:w-[60%] p-10 lg:p-14">
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-600">First Name</label>
                                    <Input placeholder="John" className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#113768] transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-600">Last Name</label>
                                    <Input placeholder="Doe" className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#113768] transition-colors" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-600">Email</label>
                                    <Input type="email" placeholder="john@example.com" className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#113768] transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-600">Phone Number</label>
                                    <Input placeholder="+1 012 3456 789" className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#113768] transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-semibold text-slate-600 block">Select Subject?</label>
                                <div className="flex flex-wrap gap-6">
                                    {['General Inquiry', 'Technical Support', 'Partnership', 'Other'].map((subject) => (
                                        <label key={subject} className="flex items-center gap-2 cursor-pointer group">
                                            <input type="radio" name="subject" className="w-4 h-4 accent-[#113768]" />
                                            <span className="text-sm text-slate-600 group-hover:text-[#113768] transition-colors">{subject}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-600">Message</label>
                                <textarea
                                    placeholder="Write your message.."
                                    className="w-full min-h-[120px] border-0 border-b border-slate-200 rounded-none px-0 py-2 focus:ring-0 focus:border-[#113768] transition-colors resize-none outline-none text-slate-700"
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button className="bg-[#113768] hover:bg-blue-900 text-white px-10 py-6 font-bold rounded-lg shadow-lg shadow-blue-900/20">
                                    Send Message
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </Container>
        </section>
    );
};


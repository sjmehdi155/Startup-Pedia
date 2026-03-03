import Image from "next/image";
import { Container } from "@/components/ui/Container";

export const CoreValues = () => {
    return (
        <section className="py-16 bg-white space-y-24">
            <Container>
                {/* Group 1: Image Left, Content Right */}
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="w-full lg:w-1/2">
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
                            <Image
                                src="/images/About%20Us%201.png"
                                alt="Collaborative learning"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2 space-y-12">
                        <div>
                            <h3 className="text-2xl font-bold text-[#113768] mb-4">Interact with the best</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                We bypass the textbooks and learn from people who have participated in world stage business noticed.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[#113768] mb-4">Get access to a like-minded community</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                They say you are the five people you surround yourself with. Our workshops provide you with an opportunity to connect with individuals like you.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>

            <Container>
                {/* Group 2: Content Left, Image Right */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                    <div className="w-full lg:w-1/2">
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
                            <Image
                                src="/images/About%20Us%202.png"
                                alt="Industry preparation"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2 space-y-12">
                        <div>
                            <h3 className="text-2xl font-bold text-[#113768] mb-4">Be industry ready</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Our modules and interactive workshops give you insights into working inside the industry.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[#113768] mb-4">Vision & Mission</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                We believe that every story matters, and keeping this in mind, we want to build a platform that hosts stories that matter and are worth reading. We aim to bring you the sight and flavors of almost every aspect.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

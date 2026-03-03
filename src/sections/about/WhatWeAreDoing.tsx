import { Container } from "@/components/ui/Container";

export const WhatWeAreDoing = () => {
    return (
        <section className="pt-16 pb-20 bg-white">
            <Container>
                <div className="max-w-[1000px] mx-auto text-center">
                    <h2 className="text-[36px] font-bold text-[#113768] mb-2 leading-tight">
                        What we have been doing!
                    </h2>
                    <p className="text-[#104C91] text-xl mb-12 font-medium italic">
                        As a long road, but it&apos;s worth it
                    </p>

                    <div className="space-y-8 text-slate-700 text-lg leading-relaxed max-w-[900px] mx-auto">
                        <p className="italic font-medium">
                            We are a Noida-based media-tech platform featuring stories of change-makers, social entrepreneurs, small/medium-family and innovative startups. We empower the digital reach of brands and help them reach at the recognition they deserve.
                        </p>

                        <p className="font-medium">
                            One of our core services is helping the startup culture of India through organizing workshops from start by industry experts.
                        </p>

                        <p className="font-medium">
                            Our workshops foster an environment of learning and immense benefits.
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    );
};

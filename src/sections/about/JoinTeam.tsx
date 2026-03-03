import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

interface JoinPointProps {
    title: string;
    description: string;
    image: string;
    vector: string;
    isReversed?: boolean;
}

const JoinPoint: React.FC<JoinPointProps> = ({ title, description, image, vector, isReversed }) => (
    <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24 relative`}>
        {/* Content */}
        <div className="w-full lg:w-1/2">
            <div className="max-w-[450px] mx-auto lg:mx-0">
                <h3 className="text-2xl font-bold text-[#113768] mb-4">{title}</h3>
                <p className="text-slate-600 leading-relaxed">
                    {description}
                </p>
            </div>
        </div>

        {/* Vertical Line Connector (Visible on desktop) */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-200 -z-10" />

        {/* Node with Vector */}
        <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 items-center justify-center z-10 shadow-sm">
            <Image src={vector} alt="icon" width={24} height={24} className="object-contain" />
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2">
            <div className="relative w-full aspect-square max-w-[400px] mx-auto bg-[#F8FAFC] rounded-[40px] p-8 shadow-sm">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-contain p-8"
                />
            </div>
        </div>
    </div>
);

export const JoinTeam = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <Container>
                <div className="text-center mb-20">
                    <h2 className="text-[36px] font-bold text-[#113768]">
                        Why you should join our team?
                    </h2>
                </div>

                <div className="relative space-y-24 lg:space-y-0">
                    <JoinPoint
                        title="Interaction with change makers"
                        description="At our workspace, you'll gain mentors and a network that includes many of the small and medium-family and startups across the country."
                        image="/images/About%20Us%203.png"
                        vector="/images/About%20Us%20Vector.png"
                    />
                    <JoinPoint
                        title="Trainings from industry experts"
                        description="We focus on learning and improving skills through our hands-on workshops. We also focus on giving you training from industry experts in various fields."
                        image="/images/About%20Us%204.png"
                        vector="/images/About%20Us%20Vector-1.png"
                        isReversed
                    />
                    <JoinPoint
                        title="Aspire to inspire"
                        description="We want to inspire our teams to achieve their goals and become leaders of themselves and others. At our workspace, we provide an environment to learn, grow and excel in your skills."
                        image="/images/About%20Us%205.png"
                        vector="/images/About%20Us%20Vector-2.png"
                    />
                </div>
            </Container>
        </section>
    );
};

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Star, Users, Globe } from "lucide-react";
import { Course } from "@/types";

interface CourseDetailHeroProps {
    course: Course;
}

export const CourseDetailHero = ({ course }: CourseDetailHeroProps) => {
    return (
        <section className="relative overflow-hidden bg-white pt-32 pb-24 border-b border-slate-100">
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
                    <div className="w-full lg:w-3/5">
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-8">
                            <Link href="/" className="hover:text-[#113768] transition-colors">Home</Link>
                            <span>/</span>
                            <Link href="/learn" className="hover:text-[#113768] transition-colors">Learn</Link>
                            <span>/</span>
                            <span className="text-[#113768]">{course.category}</span>
                        </div>

                        <h1 className="text-[40px] lg:text-[48px] font-bold text-[#113768] leading-[1.2] mb-6">
                            {course.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 mb-8 text-sm text-slate-600">
                            <div className="flex items-center gap-1.5">
                                <div className="flex items-center text-amber-500 font-bold">
                                    {course.rating.toFixed(1)}
                                    <Star size={16} fill="currentColor" className="ml-0.5" />
                                </div>
                                <span className="underline text-slate-400">({course.reviews.toLocaleString()} reviews)</span>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <Users size={18} className="text-[#113768]" />
                                <span className="font-medium text-slate-700">{course.enrollmentCount.toLocaleString()} Students Enrolled</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mb-10">
                            <div className="flex items-center text-sm font-medium text-slate-700">
                                <span className="text-slate-400 mr-2">Created by:</span>
                                <span className="text-[#113768] hover:underline cursor-pointer">{course.author}</span>
                            </div>
                            <div className="flex items-center text-sm font-medium text-slate-700">
                                <Globe size={16} className="mr-1.5 text-slate-400" />
                                <span>English</span>
                            </div>
                        </div>

                        <Button className="bg-[#113768] hover:bg-blue-900 text-white rounded-none px-12 py-6 font-bold text-lg">
                            Start Learning
                        </Button>
                    </div>

                    {/* Image Area */}
                    <div className="w-full lg:w-2/5 relative">
                        <div className="relative w-full aspect-[4/3] max-w-[600px] ml-auto">
                            <Image
                                src="/images/Learn%202.png"
                                alt="Course Illustration"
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

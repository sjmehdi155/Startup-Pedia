"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Star, Heart, ChevronDown } from "lucide-react";
import coursesData from "@/data/courses.json";

interface MyCourse {
    id: string;
    title: string;
    thumbnail: string;
    rating: number;
    reviews: number;
    author: string;
    date: string;
    progress: number;
}

const myCourses: MyCourse[] = coursesData.slice(0, 8).map((course, i) => ({
    id: course.id,
    title: course.title,
    thumbnail: course.thumbnail,
    rating: course.rating,
    reviews: course.reviews,
    author: course.author,
    date: course.date,
    progress: [40, 45, 40, 45, 40, 45, 40, 45][i],
}));

export const MyCoursesSection = () => {
    return (
        <section className="py-20 bg-white">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-[32px] font-bold text-[#113768] uppercase tracking-wider">
                        My Courses
                    </h2>
                </div>

                {/* Filter */}
                <div className="mb-10">
                    <button className="flex items-center gap-2 text-sm font-bold text-[#113768]">
                        Recent
                        <ChevronDown size={16} />
                    </button>
                </div>

                {/* Course Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {myCourses.map((course) => (
                        <div key={course.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            {/* Thumbnail */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    className="object-cover w-full h-full"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-4">
                                <h3 className="font-bold text-sm leading-tight text-[#113768] mb-1 line-clamp-2">
                                    {course.title}
                                </h3>
                                <p className="text-xs text-slate-500 mb-0.5">
                                    by <span className="font-medium text-slate-700">{course.author}</span>
                                </p>
                                <p className="text-xs text-slate-400 mb-2">{course.date}</p>

                                {/* Rating & Heart */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-sm font-bold text-amber-500">{course.rating.toFixed(1)}</span>
                                        <div className="flex items-center gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={12}
                                                    className={i < Math.floor(course.rating) ? "text-amber-500 fill-amber-500" : "text-gray-300"}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs text-slate-400">({course.reviews})</span>
                                    </div>
                                    <Heart size={16} className="text-slate-300 hover:text-red-500 cursor-pointer transition-colors" />
                                </div>

                                {/* Progress */}
                                <div className="flex items-center gap-3 mb-4">
                                    {/* Circular Progress */}
                                    <div className="relative w-10 h-10 flex-shrink-0">
                                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                            <circle
                                                cx="18" cy="18" r="15.5"
                                                fill="none"
                                                stroke="#E2E8F0"
                                                strokeWidth="3"
                                            />
                                            <circle
                                                cx="18" cy="18" r="15.5"
                                                fill="none"
                                                stroke="#113768"
                                                strokeWidth="3"
                                                strokeDasharray={`${course.progress * 0.97} 97`}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-slate-500">Completed</p>
                                        <p className="text-sm font-bold text-[#113768]">{course.progress}%</p>
                                    </div>
                                </div>

                                {/* Resume Button */}
                                <Button className="w-28 py-2 text-xs bg-[#113768] hover:bg-blue-900 text-white rounded-lg font-bold">
                                    Resume
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More */}
                <div className="mt-12 flex justify-center">
                    <Button
                        variant="outline"
                        className="px-10 py-3 border-[#113768] text-[#113768] rounded-lg font-bold hover:bg-slate-50"
                    >
                        View More
                    </Button>
                </div>
            </Container>
        </section>
    );
};

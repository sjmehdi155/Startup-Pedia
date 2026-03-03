"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { CourseCard } from "@/components/common/CourseCard";
import { Button } from "@/components/ui/Button";
import { Course } from "@/types";

interface CourseGridProps {
    courses: Course[];
}

export const CourseGrid = ({ courses }: CourseGridProps) => {
    const categories = ["Marketing", "Product Management", "Business Development", "Financial Management"];
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);

    const filteredCourses = courses.filter(course => course.category === selectedCategory);

    return (
        <section className="py-16 bg-white">
            <Container>
                {/* Popular Courses Section (Top Row) */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-[#113768] mb-8">Popular and trending courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {courses.slice(0, 4).map((course) => (
                            <CourseCard key={`popular-${course.id}`} course={course} />
                        ))}
                    </div>
                </div>

                {/* Tabbed Filtering Grid */}
                <div>
                    {/* Tabs */}
                    <div className="flex flex-wrap border-b border-slate-200 mb-10 overflow-x-auto scrollbar-hide">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all duration-200 ${selectedCategory === category
                                    ? "border-[#113768] text-[#113768]"
                                    : "border-transparent text-slate-400 hover:text-slate-600"
                                    }`}
                            >
                                {category.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                        {/* Repeat items if needed to show a full grid as in screenshot */}
                        {[...filteredCourses, ...filteredCourses, ...filteredCourses].slice(0, 12).map((course, idx) => (
                            <CourseCard key={`tab-${course.id}-${idx}`} course={course} />
                        ))}
                    </div>

                    {/* Show More Button */}
                    <div className="mt-16 text-center">
                        <Button className="bg-[#113768] hover:bg-blue-900 text-white rounded-none px-12 py-6 font-bold">
                            Show More
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
};

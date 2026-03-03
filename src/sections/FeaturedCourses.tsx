"use client";

import { useEffect, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { CourseCard } from '@/components/common/CourseCard';
import { api } from '@/lib/api';
import { Course } from '@/types';

export const FeaturedCourses = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const data = await api.getCourses();
                // Take only the first 3 for the featured section
                setCourses(data.slice(0, 3));
            } catch (error) {
                console.error("Failed to fetch courses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    if (loading) {
        return (
            <section className="py-20 bg-slate-50">
                <Container>
                    <div className="h-96 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                </Container>
            </section>
        );
    }

    return (
        <section className="py-20 bg-slate-50">
            <Container>
                <SectionHeader
                    title="Featured Courses"
                    subtitle="Unlock your potential with our expert-led courses designed for startup founders and business enthusiasts."
                    viewAllHref="/learn"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

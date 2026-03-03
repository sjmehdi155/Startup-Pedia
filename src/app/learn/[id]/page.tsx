import { notFound } from "next/navigation";
import { CourseDetailHero } from "@/sections/learn/CourseDetailHero";
import { CourseDetailContent } from "@/sections/learn/CourseDetailContent";
import coursesData from "@/data/courses.json";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function CourseDetailPage({ params }: PageProps) {
    const { id } = await params;
    const course = coursesData.find((c) => c.id === id);

    if (!course) {
        notFound();
    }

    return (
        <div className="flex flex-col bg-white">
            <CourseDetailHero course={course} />
            <CourseDetailContent course={course} />
        </div>
    );
}

export async function generateStaticParams() {
    return coursesData.map((course) => ({
        id: course.id,
    }));
}

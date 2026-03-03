import { LearnHero } from "@/sections/learn/LearnHero";
import { CourseGrid } from "@/sections/learn/CourseGrid";
import coursesData from "@/data/courses.json";

export default function LearnPage() {
    return (
        <div className="flex flex-col bg-white">
            <LearnHero />

            <div className="bg-white py-12 border-b border-slate-100">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-[#113768] mb-4">
                        Learn something completely new or improve your existing skills
                    </h2>
                </div>
            </div>

            <CourseGrid courses={coursesData} />
        </div>
    );
}

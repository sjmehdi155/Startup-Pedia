import Link from "next/link";
import { Star, Users, Calendar } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { Course } from "@/types";

interface CourseCardProps {
    course: Course;
}

export const CourseCard = ({ course }: CourseCardProps) => {
    return (
        <Link href={`/learn/${course.id}`} className="block h-full group">
            <Card className="overflow-hidden flex flex-col h-full border-none shadow-none group-hover:shadow-lg transition-shadow duration-300 rounded-2xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-4">
                    <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#113768] text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                        {course.category}
                    </div>
                </div>

                <CardHeader className="p-0 mb-2">
                    <h3 className="font-bold text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                        {course.title}
                    </h3>
                </CardHeader>

                <CardContent className="p-0 flex-grow">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                        <span className="font-medium text-slate-700">by {course.author}</span>
                        <span>•</span>
                        <div className="flex items-center">
                            <Calendar size={12} className="mr-1" />
                            {course.date}
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-1.5">
                            <div className="flex items-center text-amber-500 font-bold text-sm">
                                {course.rating.toFixed(1)}
                                <Star size={14} fill="currentColor" className="ml-0.5" />
                            </div>
                            <span className="text-xs text-slate-400">({course.reviews.toLocaleString()})</span>
                        </div>

                        <div className="flex items-center text-xs text-slate-500 font-medium">
                            <Users size={14} className="mr-1" />
                            {course.enrollmentCount.toLocaleString()}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
};

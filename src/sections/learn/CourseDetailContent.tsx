"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Check, ChevronDown, ChevronUp, Briefcase, GraduationCap, Languages } from "lucide-react";
import { Course, Instructor } from "@/types";

interface CourseDetailContentProps {
    course: Course;
}

export const CourseDetailContent = ({ course }: CourseDetailContentProps) => {
    const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);

    return (
        <section className="py-20 bg-white">
            <Container>
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left Column: Course Details */}
                    <div className="w-full lg:w-2/3">
                        {/* What you'll learn */}
                        <div className="mb-16 p-8 border border-slate-100 rounded-2xl bg-slate-50/30">
                            <h2 className="text-2xl font-bold text-[#113768] mb-8">What you&apos;ll learn</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {course.objectives.map((objective, idx) => (
                                    <div key={idx} className="flex gap-3">
                                        <Check size={18} className="text-green-500 shrink-0 mt-1" />
                                        <span className="text-sm text-slate-700">{objective}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Course Content */}
                        <div className="mb-16">
                            <h2 className="text-2xl font-bold text-[#113768] mb-8">Course content</h2>
                            <div className="border border-slate-200 rounded-xl overflow-hidden">
                                {course.modules.map((module, idx) => (
                                    <div key={idx} className="border-b border-slate-200 last:border-none">
                                        <button
                                            onClick={() => setOpenModuleIdx(openModuleIdx === idx ? null : idx)}
                                            className="w-full flex items-center justify-between p-5 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                                        >
                                            <span className="font-bold text-[#113768] text-left">{module.title}</span>
                                            {openModuleIdx === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </button>
                                        {openModuleIdx === idx && (
                                            <div className="p-5 bg-white space-y-4">
                                                {module.lessons.map((lesson, lIdx) => (
                                                    <div key={lIdx} className="flex items-center text-sm text-slate-600 gap-3">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                                        {lesson}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Requirements */}
                        <div className="mb-16">
                            <h2 className="text-2xl font-bold text-[#113768] mb-6">Requirements</h2>
                            <ul className="list-disc pl-5 space-y-3">
                                {course.requirements.map((req, idx) => (
                                    <li key={idx} className="text-sm text-slate-700 leading-relaxed font-medium">
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Description */}
                        <div className="mb-16">
                            <h2 className="text-2xl font-bold text-[#113768] mb-6">Description</h2>
                            <div className="text-sm text-slate-700 leading-relaxed font-medium space-y-4">
                                {course.description.split('. ').map((para, idx) => (
                                    <p key={idx}>{para}.</p>
                                ))}
                            </div>
                        </div>

                        {/* Instructor */}
                        <div className="mb-16 pt-16 border-t border-slate-100">
                            <h2 className="text-2xl font-bold text-[#113768] mb-8">Instructor</h2>
                            <div className="flex flex-col sm:flex-row gap-8 items-start mb-8">
                                <div className="relative w-24 h-24 shrink-0 overflow-hidden rounded-full border-4 border-slate-50">
                                    <img src={course.instructor.image} alt={course.instructor.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#113768] mb-1">{course.instructor.name}</h3>
                                    <p className="text-slate-500 text-sm mb-4 font-medium">{course.instructor.title}</p>
                                    <p className="text-sm text-slate-700 leading-relaxed max-w-[600px] mb-6 font-medium">
                                        {course.instructor.bio}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Instructor Profile Extra Info */}
                    <div className="w-full lg:w-1/3">
                        <div className="sticky top-32 space-y-8">
                            {/* Tags/Expertise */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Expert In</h4>
                                <div className="flex flex-wrap gap-2">
                                    {course.instructor.expertIn.map((tag, idx) => (
                                        <span key={idx} className="bg-[#113768] text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Languages */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Fluent In</h4>
                                <div className="flex flex-wrap gap-2">
                                    {course.instructor.fluentIn.map((lang, idx) => (
                                        <span key={idx} className="bg-[#113768]/10 text-[#113768] text-[10px] font-bold px-3 py-1.5 uppercase tracking-wide">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Education */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Education</h4>
                                <div className="space-y-4">
                                    {course.instructor.education.map((edu, idx) => (
                                        <div key={idx} className="flex gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center shrink-0">
                                                <GraduationCap size={20} className="text-[#113768]" />
                                            </div>
                                            <span className="text-xs text-slate-700 font-bold self-center">{edu}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Experience */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Work Experience</h4>
                                <div className="space-y-4">
                                    {course.instructor.experience.map((exp, idx) => (
                                        <div key={idx} className="flex gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center shrink-0">
                                                <Briefcase size={20} className="text-[#113768]" />
                                            </div>
                                            <span className="text-xs text-slate-700 font-bold self-center">{exp}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

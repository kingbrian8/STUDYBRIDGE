import Link from "next/link";
import { GraduationCap, ChevronRight } from "lucide-react";

const grades = [
    { level: "Grade 8", desc: "Senior Phase foundation" },
    { level: "Grade 9", desc: "Key phase before subject choice" },
    { level: "Grade 10", desc: "FET Phase: Subject specialization" },
    { level: "Grade 11", desc: "Intensive exam preparation" },
    { level: "Grade 12", desc: "Matric: Final year & NSC exams" },
];

export default function GradesSection() {
    return (
        <section className="py-24 bg-slate-950/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Select Your Grade</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Choose your grade to access tailored study notes, past papers, and quizzes aligned with the South African CAPS curriculum.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {grades.map((grade) => (
                        <Link
                            key={grade.level}
                            href={`/grades/${grade.level.toLowerCase().replace(" ", "-")}`}
                            className="glass-card group p-8 text-center flex flex-col items-center hover:scale-105"
                        >
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-500 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                <GraduationCap className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{grade.level}</h3>
                            <p className="text-sm text-slate-400 mb-6">{grade.desc}</p>
                            <div className="mt-auto flex items-center text-sm font-semibold text-blue-400 group-hover:text-blue-300">
                                View Subjects
                                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

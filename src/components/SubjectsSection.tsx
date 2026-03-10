import Link from "next/link";
import {
    Calculator,
    FlaskConical,
    Dna,
    BadgeDollarSign,
    Globe2,
    Briefcase,
    Languages,
    BookOpenCheck
} from "lucide-react";

const subjects = [
    { name: "Mathematics", icon: Calculator, color: "bg-blue-500" },
    { name: "Maths Literacy", icon: BookOpenCheck, color: "bg-indigo-500" },
    { name: "Physical Sciences", icon: FlaskConical, color: "bg-purple-500" },
    { name: "Life Sciences", icon: Dna, color: "bg-emerald-500" },
    { name: "Accounting", icon: BadgeDollarSign, color: "bg-amber-500" },
    { name: "Geography", icon: Globe2, color: "bg-cyan-500" },
    { name: "Business Studies", icon: Briefcase, color: "bg-rose-500" },
    { name: "English", icon: Languages, color: "bg-teal-500" },
];

export default function SubjectsSection() {
    return (
        <section className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Popular Subjects</h2>
                        <p className="text-slate-400 max-w-2xl">
                            Explore our most accessed subjects. Each subject contains detailed CAPS-aligned notes,
                            interactive quizzes, and a comprehensive archive of past papers.
                        </p>
                    </div>
                    <Link
                        href="/subjects"
                        className="text-blue-400 font-semibold hover:text-blue-300 transition-colors"
                    >
                        View All Subjects →
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {subjects.map((subject) => {
                        const Icon = subject.icon;
                        return (
                            <Link
                                key={subject.name}
                                href={`/subjects/${subject.name.toLowerCase().replace(" ", "-")}`}
                                className="glass-card group p-6 flex items-center gap-4 hover:translate-y-[-4px]"
                            >
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${subject.color}/10 text-white transition-all group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]`}>
                                    <Icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white transition-colors group-hover:text-blue-400">
                                        {subject.name}
                                    </h3>
                                    <p className="text-xs text-slate-500">Study materials & quizzes</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

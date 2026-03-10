"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, GraduationCap, Loader2, BookOpen } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getIcon } from "@/lib/utils/icons";
import { demoGrades, demoSubjects } from "@/lib/utils/demo-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Grade {
    level: string;
    description: string;
}

interface Subject {
    name: string;
    slug: string;
    icon_name: string;
    color_class: string;
    description: string;
}

export default function GradeDetailPage() {
    const { slug } = useParams();
    const [grade, setGrade] = useState<Grade | null>(null);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch grade details
                const { data: gradeData, error: gradeError } = await supabase
                    .from("grades")
                    .select("level, description, id")
                    .eq("slug", slug)
                    .single();

                if (gradeError) throw gradeError;
                setGrade(gradeData);

                // Fetch subjects linked to this grade
                const { data: subjectsData, error: subjectsError } = await supabase
                    .from("subjects")
                    .select(`
                        name, 
                        slug, 
                        icon_name, 
                        color_class, 
                        description,
                        grade_subjects!inner(grade_id)
                    `)
                    .eq("grade_subjects.grade_id", gradeData.id);

                if (subjectsError) throw subjectsError;
                setSubjects(subjectsData as any);
            } catch (err: any) {
                console.error("Error fetching grade data:", err);
                // Fallback to demo data
                const fallbackGrade = demoGrades.find(g => g.slug === slug);
                if (fallbackGrade) {
                    setGrade({ level: fallbackGrade.level, description: fallbackGrade.desc });
                    setSubjects(demoSubjects.slice(0, 6)); // Show some subjects as demo
                } else {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        };

        if (slug) fetchData();
    }, [slug, supabase]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="h-12 w-12 text-primary-cyan animate-spin" />
                </div>
                <Footer />
            </div>
        );
    }

    if (error || !grade) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <h1 className="text-4xl font-black text-white mb-4">Grade Not Found</h1>
                    <p className="text-slate-400 mb-8">{error || "The grade you are looking for doesn't exist."}</p>
                    <Link href="/" className="btn-primary rounded-full px-8 py-3 font-bold">
                        Back to Home
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />
            
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-2 text-primary-cyan font-bold mb-8 hover:opacity-80 transition-opacity">
                        <ChevronLeft className="h-4 w-4" />
                        Back to Home
                    </Link>
                    
                    <div className="flex items-center gap-6">
                        <div className="h-20 w-20 rounded-3xl bg-brand-gradient p-[1px]">
                            <div className="h-full w-full rounded-[23px] bg-slate-950 flex items-center justify-center">
                                <GraduationCap className="h-10 w-10 text-white" />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-5xl font-black text-white mb-2">{grade.level}</h1>
                            <p className="text-slate-400 text-lg max-w-2xl">{grade.description}</p>
                        </div>
                    </div>
                </div>
            </header>

            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-black text-white">Available Subjects</h2>
                        <span className="bg-primary-cyan/10 text-primary-cyan px-4 py-1 rounded-full text-sm font-bold border border-primary-cyan/20">
                            {subjects.length} Subjects
                        </span>
                    </div>

                    {subjects.length === 0 ? (
                        <div className="glass-card p-12 text-center">
                            <BookOpen className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                            <p className="text-slate-400 font-medium">No subjects found for this grade yet.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {subjects.map((subject) => {
                                const Icon = getIcon(subject.icon_name);
                                return (
                                    <Link 
                                        key={subject.slug} 
                                        href={`/subjects/${subject.slug}`}
                                        className="glass-card group p-8 hover:border-accent-purple/50"
                                    >
                                        <div className={`h-14 w-14 rounded-2xl ${subject.color_class} flex items-center justify-center text-white mb-6 shadow-xl group-hover:scale-110 transition-transform`}>
                                            <Icon className="h-8 w-8" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-cyan transition-colors">
                                            {subject.name}
                                        </h3>
                                        <p className="text-slate-400 mb-6 leading-relaxed">
                                            {subject.description}
                                        </p>
                                        <div className="flex items-center gap-2 text-primary-cyan font-bold">
                                            <span>Explore Content</span>
                                            <div className="h-px flex-1 bg-white/5" />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}

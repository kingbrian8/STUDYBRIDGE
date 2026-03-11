"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, ChevronRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { demoGrades } from "@/lib/utils/demo-data";

interface Grade {
    level: string;
    desc: string;
    slug: string;
}

export default function GradesSection() {
    const [grades, setGrades] = useState<Grade[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchGrades = async () => {
            try {
                const { data, error } = await supabase
                    .from("grades")
                    .select("level, description, slug")
                    .order("level", { ascending: true });

                if (error) throw error;
                if (data) {
                    setGrades(data.map((g: any) => ({
                        level: g.level,
                        desc: g.description || "",
                        slug: g.slug
                    })));
                } else {
                    // Fallback to demo data if no data returned
                    setGrades(demoGrades);
                }
            } catch (err: any) {
                console.error("Error fetching grades:", err);
                setGrades(demoGrades); // Fallback on error
            } finally {
                setLoading(false);
            }
        };

        fetchGrades();
    }, [supabase]);

    return (
        <section id="grades" className="py-24 bg-background/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Select Your Grade</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Choose your grade to access tailored study notes, past papers, and quizzes aligned with the South African CAPS curriculum.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-12">
                        <Loader2 className="h-8 w-8 text-primary-cyan animate-spin" />
                    </div>
                ) : (
                    <div className="relative">
                        {/* Colorful background spread underneath all cards */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-30 pointer-events-none z-0 mix-blend-screen">
                           <div className="absolute top-0 right-0 w-64 h-64 bg-primary-orange rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
                           <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-cyan rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent-purple/50 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000"></div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
                            {grades.map((grade) => (
                                <Link
                                    key={grade.slug}
                                    href={`/grades/${grade.slug}`}
                                    className="glass-card group p-8 text-center flex flex-col items-center hover:border-accent-lime/50"
                                >
                                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-cyan/10 text-primary-cyan transition-all group-hover:bg-accent-lime group-hover:text-black group-hover:shadow-[0_0_20px_rgba(179,255,0,0.5)]">
                                        <GraduationCap className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-xl font-black text-white mb-2">{grade.level}</h3>
                                    <p className="text-sm text-slate-400 mb-6 font-medium group-hover:text-slate-300 transition-colors">{grade.desc}</p>
                                    <div className="mt-auto flex items-center text-sm font-bold text-primary-cyan group-hover:text-accent-lime transition-colors">
                                        View Subjects
                                        <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

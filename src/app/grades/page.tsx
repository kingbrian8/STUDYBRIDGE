"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, Loader2, ChevronRight, School } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { demoGrades } from "@/lib/utils/demo-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Grade {
    level: string;
    slug: string;
    description: string;
}

export default function GradesPage() {
    const [grades, setGrades] = useState<Grade[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchGrades = async () => {
            try {
                const { data, error } = await supabase
                    .from("grades")
                    .select("level, slug, description")
                    .order("level", { ascending: true });

                if (error) throw error;
                if (data) {
                    setGrades(data as Grade[]);
                } else {
                    setGrades(demoGrades.map(g => ({ level: g.level, slug: g.slug, description: g.desc })));
                }
            } catch (err: any) {
                console.error("Error fetching grades:", err);
                setGrades(demoGrades.map(g => ({ level: g.level, slug: g.slug, description: g.desc })));
            } finally {
                setLoading(false);
            }
        };

        fetchGrades();
    }, [supabase]);

    // Also normalize on empty data
    const normalizedGrades = grades.map(g => ({
        ...g,
        description: g.description || (g as any).desc || ""
    }));

    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />
            
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50 text-center">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-lime/10 border border-accent-lime/20 text-accent-lime font-bold text-sm mb-6 uppercase tracking-widest">
                        <School className="h-4 w-4" />
                        Choose Your Path
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
                        Grades <span className="gradient-text">8–12</span>
                    </h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
                        Select your grade to access specialized notes, term-specific past papers, 
                        and subject-specific study guides tailored for your level.
                    </p>
                </div>
            </header>

            <section className="py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <Loader2 className="h-12 w-12 text-primary-cyan animate-spin" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {normalizedGrades.map((grade) => (
                                <Link 
                                    key={grade.slug} 
                                    href={`/grades/${grade.slug}`}
                                    className="glass-card group p-10 hover:border-primary-cyan/50"
                                >
                                    <div className="h-16 w-16 rounded-2xl bg-brand-gradient flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,210,255,0.3)]">
                                        <GraduationCap className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-3xl font-black text-white mb-4 group-hover:text-primary-cyan transition-colors">
                                        {grade.level}
                                    </h3>
                                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                                        {grade.description || `Comprehensive resources and past papers for Grade ${grade.level.split(' ')[1]}.`}
                                    </p>
                                    <div className="flex items-center justify-between text-sm font-black uppercase tracking-widest text-primary-orange pt-6 border-t border-white/5">
                                        <span>View Subjects</span>
                                        <ChevronRight className="h-5 w-5" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}

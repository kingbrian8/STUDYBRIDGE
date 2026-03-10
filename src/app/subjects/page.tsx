"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Loader2, ChevronRight, LayoutGrid } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getIcon } from "@/lib/utils/icons";
import { demoSubjects } from "@/lib/utils/demo-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Subject {
    name: string;
    slug: string;
    icon_name: string;
    color_class: string;
    description: string;
}

export default function SubjectsPage() {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const { data, error } = await supabase
                    .from("subjects")
                    .select("name, slug, icon_name, color_class, description")
                    .order("name", { ascending: true });

                if (error) throw error;
                if (data) {
                    setSubjects(data as Subject[]);
                } else {
                    setSubjects(demoSubjects);
                }
            } catch (err: any) {
                console.error("Error fetching subjects:", err);
                setSubjects(demoSubjects);
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, [supabase]);

    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />
            
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-cyan/10 border border-primary-cyan/20 text-primary-cyan font-bold text-sm mb-6">
                        <LayoutGrid className="h-4 w-4" />
                        Explore Our Curriculum
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6">All Subjects</h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
                        Access high-quality study materials, notes, and past papers for all Grade 8–12 subjects. 
                        CAPS-aligned and updated for the 2024 academic year.
                    </p>
                </div>
            </header>

            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <Loader2 className="h-12 w-12 text-primary-cyan animate-spin" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {subjects.map((subject) => {
                                const Icon = getIcon(subject.icon_name);
                                return (
                                    <Link 
                                        key={subject.slug} 
                                        href={`/subjects/${subject.slug}`}
                                        className="glass-card group p-6 flex flex-col hover:border-primary-cyan/50"
                                    >
                                        <div className={`h-12 w-12 rounded-xl ${subject.color_class} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-xl font-black text-white mb-2 group-hover:text-primary-cyan transition-colors line-clamp-1">
                                            {subject.name}
                                        </h3>
                                        <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                                            {subject.description}
                                        </p>
                                        <div className="mt-auto flex items-center justify-between text-xs font-bold uppercase tracking-widest text-primary-cyan pt-4 border-t border-white/5">
                                            <span>Explore</span>
                                            <ChevronRight className="h-4 w-4" />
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

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getIcon } from "@/lib/utils/icons";

interface Subject {
    name: string;
    slug: string;
    icon_name: string;
    color_class: string;
    description: string;
}

export default function SubjectsSection() {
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
                    .limit(8);

                if (error) throw error;
                if (data) {
                    setSubjects(data as Subject[]);
                }
            } catch (err: any) {
                console.error("Error fetching subjects:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, [supabase]);

    return (
        <section id="subjects" className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Popular Subjects</h2>
                        <p className="text-slate-400 max-w-2xl text-lg">
                            Explore our most accessed subjects. Each subject contains detailed CAPS-aligned notes,
                            interactive quizzes, and a comprehensive archive of past papers.
                        </p>
                    </div>
                    <Link
                        href="/subjects"
                        className="text-primary-cyan font-bold hover:text-primary-orange transition-colors"
                    >
                        View All Subjects →
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-12">
                        <Loader2 className="h-8 w-8 text-primary-cyan animate-spin" />
                    </div>
                ) : error ? (
                    <div className="text-center py-12">
                        <p className="text-rose-500 font-bold mb-4">Failed to load subjects: {error}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {subjects.map((subject) => {
                            const Icon = getIcon(subject.icon_name);
                            return (
                                <Link
                                    key={subject.slug}
                                    href={`/subjects/${subject.slug}`}
                                    className="glass-card group p-6 flex items-center gap-4 hover:border-primary-orange/30"
                                >
                                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${subject.color_class}/10 text-white transition-all group-hover:bg-brand-gradient group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,140,0,0.4)]`}>
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white transition-colors group-hover:text-primary-cyan">
                                            {subject.name}
                                        </h3>
                                        <p className="text-xs text-slate-500 font-medium">{subject.description}</p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}

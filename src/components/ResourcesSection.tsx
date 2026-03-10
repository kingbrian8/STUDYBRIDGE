"use client";

import { useEffect, useState } from "react";
import { FileText, Lightbulb, Zap, CheckCircle2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getIcon } from "@/lib/utils/icons";

interface Resource {
    title: string;
    slug: string;
    description: string;
    icon_name: string;
    count_label: string;
}

export default function ResourcesSection() {
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const { data, error } = await supabase
                    .from("resources")
                    .select("title, slug, description, icon_name, count_label")
                    .order("created_at", { ascending: true });

                if (error) throw error;
                if (data) {
                    setResources(data as Resource[]);
                }
            } catch (err: any) {
                console.error("Error fetching resources:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchResources();
    }, [supabase]);

    return (
        <section id="resources" className="py-24 bg-background/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                            More Than Just <br />
                            <span className="gradient-text text-6xl block mt-2">Past Papers</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            StudyBridge provides a holistic learning experience. Our AI-powered platform
                            automatically links notes to relevant past papers and quizzes based on topic metadata.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "CAPS curriculum aligned content",
                                "Instant feedback on practice quizzes",
                                "Automated notes management",
                                "Expert tutoring marketplace",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-300 font-medium">
                                    <CheckCircle2 className="h-5 w-5 text-accent-lime" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="rounded-full bg-white/5 border border-white/10 px-8 py-3 font-bold text-white hover:border-primary-cyan transition-all">
                            Explore All Resources
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        {loading ? (
                            <div className="flex justify-center items-center py-12">
                                <Loader2 className="h-8 w-8 text-primary-cyan animate-spin" />
                            </div>
                        ) : error ? (
                            <div className="text-center py-12">
                                <p className="text-rose-500 font-bold mb-4">Failed to load resources: {error}</p>
                            </div>
                        ) : (
                            resources.map((resource) => {
                                const Icon = getIcon(resource.icon_name);
                                return (
                                    <div key={resource.slug} className="glass-card p-8 flex items-start gap-6 group hover:border-primary-orange/50">
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-cyan/10 text-primary-cyan group-hover:bg-brand-gradient group-hover:text-white transition-all group-hover:shadow-[0_0_20px_rgba(0,210,255,0.4)]">
                                            <Icon className="h-7 w-7" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-xl font-bold text-white group-hover:text-primary-cyan transition-colors">{resource.title}</h3>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-primary-orange bg-primary-orange/10 px-2 py-1 rounded">
                                                    {resource.count_label}
                                                </span>
                                            </div>
                                            <p className="text-slate-400 font-medium">{resource.description}</p>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
    ChevronLeft, Loader2, FileText, CheckCircle2,
    Clock, Download, PlayCircle, BookOpen, Sparkles, ChevronRight
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getIcon } from "@/lib/utils/icons";
import { demoSubjects, demoTopics, fallbackTopics, type Topic } from "@/lib/utils/demo-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Subject {
    name: string;
    description: string;
    icon_name: string;
    color_class: string;
}

const GRADE_COLORS: Record<string, string> = {
    "Grade 12": "bg-primary-cyan/10 text-primary-cyan border-primary-cyan/20",
    "Grade 11": "bg-primary-orange/10 text-primary-orange border-primary-orange/20",
    "Grade 10": "bg-accent-lime/10 text-accent-lime border-accent-lime/20",
    "Grade 9":  "bg-accent-purple/10 text-accent-purple border-accent-purple/20",
    "Grade 8":  "bg-accent-pink/10 text-accent-pink border-accent-pink/20",
};

export default function SubjectDetailPage() {
    const { slug } = useParams() as { slug: string };
    const [subject, setSubject] = useState<Subject | null>(null);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    const topics: Topic[] = demoTopics[slug] || fallbackTopics;
    const grades = Array.from(new Set(topics.map(t => t.grade)));

    useEffect(() => {
        const fetchSubject = async () => {
            try {
                const { data, error } = await supabase
                    .from("subjects")
                    .select("name, description, icon_name, color_class")
                    .eq("slug", slug)
                    .single();

                if (error) throw error;
                setSubject(data);
            } catch {
                const fallback = demoSubjects.find(s => s.slug === slug);
                if (fallback) setSubject(fallback);
            } finally {
                setLoading(false);
            }
        };
        if (slug) fetchSubject();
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

    if (!subject) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <h1 className="text-4xl font-black text-white mb-4">Subject Not Found</h1>
                    <Link href="/subjects" className="text-primary-cyan font-bold underline">Back to All Subjects</Link>
                </div>
                <Footer />
            </div>
        );
    }

    const Icon = getIcon(subject.icon_name);

    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />

            {/* ─── Header ─── */}
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-96 h-96 ${subject.color_class} opacity-10 blur-[120px] -z-10`} />
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Link href="/subjects" className="flex items-center gap-2 text-primary-cyan font-bold mb-8 hover:opacity-80 transition-opacity">
                        <ChevronLeft className="h-4 w-4" /> Back to All Subjects
                    </Link>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                        <div className="max-w-3xl">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 text-white font-bold text-xs uppercase tracking-widest mb-6 ${subject.color_class}/20`}>
                                <Icon className="h-4 w-4" /> Subject Portal
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight">{subject.name}</h1>
                            <p className="text-slate-400 text-xl leading-relaxed">
                                {subject.description} CAPS-aligned notes, past papers, and practice quizzes — all free.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-6">
                                {grades.map(g => (
                                    <span key={g} className={`px-3 py-1 rounded-full text-xs font-black border ${GRADE_COLORS[g] || "bg-white/5 text-slate-400 border-white/10"}`}>
                                        {g}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="glass-card p-8 min-w-[260px] border-primary-cyan/20">
                            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary-cyan" /> At a Glance
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { label: "Topics Available",  value: `${topics.length}`, color: "text-primary-cyan" },
                                    { label: "Study Grades",      value: grades.length === 1 ? grades[0] : `${grades.length} Grades`, color: "text-accent-lime" },
                                    { label: "Past Papers",       value: "2018–2023",          color: "text-primary-orange" },
                                    { label: "Practice Quizzes",  value: "Coming Soon",         color: "text-accent-purple" },
                                ].map((s, i) => (
                                    <div key={i} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0">
                                        <span className="text-slate-400 text-sm font-medium">{s.label}</span>
                                        <span className={`font-black text-sm ${s.color}`}>{s.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* ─── Study Notes ─── */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                        {/* Topics */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-black text-white">Study Notes & Topics</h2>
                                <span className="text-xs font-black bg-primary-cyan/10 text-primary-cyan px-3 py-1 rounded-full border border-primary-cyan/20">
                                    {topics.length} Topics
                                </span>
                            </div>

                            <div className="space-y-4">
                                {topics.map((topic, i) => (
                                    <div key={i} className="glass-card p-6 group hover:border-primary-cyan/40 transition-all cursor-pointer">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex items-start gap-4 flex-1 min-w-0">
                                                <div className="h-9 w-9 rounded-xl bg-primary-cyan/10 flex items-center justify-center text-primary-cyan shrink-0 mt-0.5 group-hover:bg-primary-cyan group-hover:text-black transition-all">
                                                    <BookOpen className="h-4 w-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                        <h3 className="text-white font-black text-base group-hover:text-primary-cyan transition-colors">{topic.title}</h3>
                                                        {topic.isNew && (
                                                            <span className="px-2 py-0.5 rounded-full bg-accent-lime/20 text-accent-lime text-xs font-black border border-accent-lime/30">NEW</span>
                                                        )}
                                                    </div>
                                                    <p className="text-slate-400 text-sm leading-relaxed">{topic.notes}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2 shrink-0">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-black border ${GRADE_COLORS[topic.grade] || "bg-white/5 text-slate-400 border-white/10"}`}>
                                                    {topic.grade}
                                                </span>
                                                <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-primary-cyan group-hover:translate-x-1 transition-all" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Resources */}
                            <div className="glass-card p-6">
                                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-primary-cyan" /> Quick Access
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        { label: "Past Exam Papers", icon: FileText, color: "text-primary-orange" },
                                        { label: "Study Notes PDF",  icon: Download, color: "text-accent-lime" },
                                        { label: "Video Tutorials",  icon: PlayCircle, color: "text-primary-cyan" },
                                        { label: "Practice Quizzes", icon: CheckCircle2, color: "text-accent-purple" },
                                    ].map((item, i) => (
                                        <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all text-slate-300 font-medium text-sm group">
                                            <div className="flex items-center gap-3">
                                                <item.icon className={`h-4 w-4 ${item.color}`} />
                                                {item.label}
                                            </div>
                                            <ChevronRight className="h-3 w-3 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Past Papers */}
                            <div className="glass-card p-6 border-primary-orange/20">
                                <FileText className="h-8 w-8 text-primary-orange mb-4" />
                                <h3 className="text-white font-bold mb-2">{subject.name} Past Papers</h3>
                                <p className="text-slate-400 text-sm mb-5">Access NSC papers from 2018–2023 with full memorandums.</p>
                                <Link href="/past-papers" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary-orange/10 border border-primary-orange/20 text-primary-orange font-bold text-sm hover:bg-primary-orange/20 transition-all">
                                    Browse Papers <ChevronRight className="h-4 w-4" />
                                </Link>
                            </div>

                            {/* Tutor CTA */}
                            <div className="rounded-3xl bg-brand-gradient p-8 text-white relative overflow-hidden">
                                <div className="absolute -right-4 -bottom-4 h-28 w-28 bg-white/10 rounded-full blur-3xl" />
                                <h3 className="text-lg font-black mb-3 relative z-10">Need Extra Help?</h3>
                                <p className="text-white/80 text-sm font-medium mb-5 relative z-10">
                                    Book a verified {subject.name} tutor from R150/hr.
                                </p>
                                <Link href="/signup" className="w-full block bg-black/30 text-white font-bold py-3 rounded-2xl hover:bg-black/50 transition-colors text-center relative z-10 text-sm border border-white/20">
                                    Find a Tutor →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

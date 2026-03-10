"use client";

import Link from "next/link";
import { FileText, Download, Search, Filter, ChevronRight, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SUBJECTS = [
    "Mathematics", "Physical Sciences", "Life Sciences", "English",
    "Accounting", "Business Studies", "Geography", "Social Sciences"
];

const YEARS = [2023, 2022, 2021, 2020, 2019, 2018];

export default function PastPapersPage() {
    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />
            
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50 text-center">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-orange/10 border border-primary-orange/20 text-primary-orange font-bold text-sm mb-6 uppercase tracking-widest">
                        <FileText className="h-4 w-4" />
                        NSC Exam Archive
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
                        Past <span className="gradient-text">Exam Papers</span>
                    </h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
                        Access a comprehensive archive of CAPS-aligned NSC past papers with full memorandums. 
                        Grade 8–12, all subjects, going back to 2018.
                    </p>
                </div>
            </header>

            {/* Search & Filter */}
            <section className="py-12 border-b border-white/5">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search by subject or grade..."
                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary-orange transition-colors"
                                readOnly
                            />
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {["Grade 12", "Grade 11", "Grade 10"].map(g => (
                                <button key={g} className="px-4 py-2 rounded-xl border border-white/5 text-slate-400 hover:bg-primary-orange/10 hover:border-primary-orange/30 hover:text-primary-orange font-bold text-sm transition-all">
                                    {g}
                                </button>
                            ))}
                            <button className="px-4 py-2 rounded-xl border border-white/5 text-slate-400 hover:bg-white/5 font-bold text-sm flex items-center gap-2 transition-all">
                                <Filter className="h-4 w-4" />
                                More Filters
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Papers Grid */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {SUBJECTS.slice(0, 6).map((subject) => (
                            <div key={subject} className="glass-card p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-primary-orange/10 flex items-center justify-center text-primary-orange border border-primary-orange/20">
                                            <BookOpen className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-white">{subject}</h3>
                                            <p className="text-slate-500 text-sm font-medium">{YEARS.length} years available</p>
                                        </div>
                                    </div>
                                    <Link href={`/subjects/${subject.toLowerCase().replace(/ /g, '-')}`} className="text-xs font-black uppercase tracking-widest text-primary-orange hover:underline flex items-center gap-1">
                                        View <ChevronRight className="h-3 w-3" />
                                    </Link>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {YEARS.map(year => (
                                        <button
                                            key={year}
                                            className="group flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-primary-orange/10 hover:border-primary-orange/30 transition-all"
                                        >
                                            <span className="text-lg font-black text-white group-hover:text-primary-orange transition-colors">{year}</span>
                                            <Download className="h-4 w-4 text-slate-600 group-hover:text-primary-orange transition-colors" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 glass-card p-10 text-center border-primary-cyan/20">
                        <h3 className="text-2xl font-black text-white mb-4">Papers Coming Soon</h3>
                        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                            We're uploading and verifying all papers with full memorandums. 
                            Sign up to get notified when your subject is available.
                        </p>
                        <Link href="/signup" className="btn-primary rounded-full px-10 py-3 font-bold inline-flex items-center gap-2 shadow-neon-cyan">
                            Notify Me When Ready
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

"use client";

import Link from "next/link";
import { Users, BookOpen, Target, Heart, ArrowRight, Zap, FileText, Lightbulb, Search, Filter, ShieldCheck, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { demoResources } from "@/lib/utils/demo-data";
import { getIcon } from "@/lib/utils/icons";

export default function ResourcesPage() {
    return (
        <main className="min-h-screen bg-slate-950 flex flex-col">
            <Navbar />
            
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50 text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-cyan rounded-full mix-blend-multiply filter blur-[128px] animate-blob"></div>
                    <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent-purple rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-2000"></div>
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple font-bold text-sm mb-6 uppercase tracking-widest">
                        <BookOpen className="h-4 w-4" />
                        Everything You Need
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
                        Study <span className="gradient-text">Resources</span>
                    </h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
                        Access our comprehensive library of formula sheets, study guides, and vital exam tips carefully curated for the CAPS curriculum.
                    </p>
                </div>
            </header>

            {/* Search & Filter */}
            <section className="py-12 border-b border-white/5 bg-slate-900/20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search for formulas, guides, or tips..."
                                className="w-full bg-slate-900/50 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-accent-purple transition-colors"
                            />
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {["Mathematics", "Physical Sciences", "Life Sciences"].map(sub => (
                                <button key={sub} className="px-4 py-2 rounded-xl border border-white/5 text-slate-400 hover:bg-accent-purple/10 hover:border-accent-purple/30 hover:text-accent-purple font-bold text-sm transition-all focus:bg-accent-purple/10 focus:text-accent-purple focus:border-accent-purple/30">
                                    {sub}
                                </button>
                            ))}
                            <button className="px-4 py-2 rounded-xl border border-white/5 text-slate-400 hover:bg-white/5 font-bold text-sm flex items-center gap-2 transition-all">
                                <Filter className="h-4 w-4" />
                                Filters
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {demoResources.map((resource, i) => {
                            const Icon = getIcon(resource.icon_name) || FileText;
                            // Assign unique colors based on index to visually separate resources
                            const colorClasses = [
                                "text-primary-orange bg-primary-orange/10 border-primary-orange/20 hover:border-primary-orange/50",
                                "text-accent-lime bg-accent-lime/10 border-accent-lime/20 hover:border-accent-lime/50",
                                "text-accent-purple bg-accent-purple/10 border-accent-purple/20 hover:border-accent-purple/50"
                            ];
                            const cardColorClass = colorClasses[i % colorClasses.length];
                            
                            // Get just the text color for the icon
                            const iconColor = cardColorClass.split(' ')[0];
                            const bgColorBtn = cardColorClass.split(' ')[1];

                            return (
                                <div key={resource.slug} className={`glass-card p-8 group flex flex-col transition-all border border-b-4 border-transparent hover:border-white/10`}>
                                    <div className="flex items-start justify-between mb-6">
                                        <div className={`h-14 w-14 rounded-2xl flex items-center justify-center mb-6 shadow-xl ${cardColorClass.split(' ').slice(0,2).join(' ')}`}>
                                            <Icon className="h-7 w-7" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-500 bg-white/5 px-3 py-1 rounded-full">
                                            {resource.count_label}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-3 group-hover:text-white transition-colors">
                                        {resource.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
                                        {resource.description}
                                    </p>
                                    
                                    <button className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-white/5 font-bold text-sm transition-all group-hover:bg-white/10 text-white`}>
                                        <Download className="h-4 w-4" />
                                        Browse Directory
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-20 rounded-3xl bg-brand-gradient p-12 text-center text-white relative overflow-hidden flex flex-col items-center">
                        <div className="absolute top-0 right-0 h-full w-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <ShieldCheck className="h-16 w-16 mb-6 text-white" />
                        <h2 className="text-3xl md:text-4xl font-black mb-4 relative z-10">Verified & Syllabus-Aligned</h2>
                        <p className="text-white/80 max-w-2xl mx-auto text-lg mb-8 relative z-10 font-medium">
                            Every resource provided on StudyBridge goes through a rigorous checking process to ensure it completely aligns with the latest DBE requirements.
                        </p>
                        <Link href="/signup" className="bg-black/40 hover:bg-black/60 border border-white/20 text-white font-black rounded-full px-8 py-4 transition-all flex items-center gap-2 relative z-10 w-fit">
                            Create Free Account
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>

                </div>
            </section>

            <Footer />
        </main>
    );
}

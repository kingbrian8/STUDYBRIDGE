"use client";

import { useState } from "react";
import Link from "next/link";
import { Brain, CheckCircle2, Timer, Trophy, Zap, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const QUIZ_CATEGORIES = [
    { name: "Mathematics", emoji: "📐", count: "250+", color: "bg-primary-cyan text-black", level: "All Grades" },
    { name: "Physical Sciences", emoji: "⚗️", count: "180+", color: "bg-primary-orange text-black", level: "Gr 10–12" },
    { name: "Life Sciences", emoji: "🧬", count: "160+", color: "bg-accent-lime text-black", level: "Gr 10–12" },
    { name: "English", emoji: "📚", count: "120+", color: "bg-accent-purple text-white", level: "All Grades" },
    { name: "Accounting", emoji: "💰", count: "90+", color: "bg-amber-500 text-black", level: "Gr 10–12" },
    { name: "Geography", emoji: "🌍", count: "100+", color: "bg-cyan-500 text-black", level: "Gr 10–12" },
];

export default function QuizzesPage() {
    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />
            
            <header className="pt-32 pb-16 border-b border-white/5 bg-background/50 text-center">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-lime/10 border border-accent-lime/20 text-accent-lime font-bold text-sm mb-6 uppercase tracking-widest">
                        <Brain className="h-4 w-4" />
                        Practice Makes Perfect
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
                        Practice <span className="text-accent-lime">Quizzes</span>
                    </h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
                        Over 1,000 CAPS-aligned exam-style questions across all Grade 8–12 subjects. 
                        Test your knowledge, track your progress, and ace your finals.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
                        {[
                            { icon: CheckCircle2, label: "1,200+ Questions", color: "text-accent-lime" },
                            { icon: Timer, label: "Timed Mode Available", color: "text-primary-cyan" },
                            { icon: Trophy, label: "Track Your Score", color: "text-primary-orange" },
                        ].map((item, i) => (
                            <div key={i} className={`flex items-center gap-2 font-bold ${item.color}`}>
                                <item.icon className="h-4 w-4" />
                                {item.label}
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            {/* Quiz Categories */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-black text-white mb-12 text-center">Choose Your Subject</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {QUIZ_CATEGORIES.map((cat) => (
                            <div key={cat.name} className="glass-card p-8 group hover:border-white/20 transition-all cursor-pointer">
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-5xl">{cat.emoji}</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-black ${cat.color}`}>
                                        {cat.count} Qs
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2 group-hover:text-accent-lime transition-colors">{cat.name}</h3>
                                <p className="text-slate-500 font-medium mb-8">{cat.level}</p>
                                <div className="w-full flex items-center justify-between text-accent-lime font-black text-sm uppercase tracking-widest pt-6 border-t border-white/5">
                                    <span>Start Quiz</span>
                                    <ChevronRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-16 rounded-3xl bg-brand-gradient p-12 text-center text-white relative overflow-hidden">
                        <div className="absolute -top-12 -right-12 h-48 w-48 bg-white/10 rounded-full blur-3xl" />
                        <Zap className="h-12 w-12 mx-auto mb-6 opacity-80" />
                        <h3 className="text-3xl font-black mb-4">Full Quiz Engine Coming Soon</h3>
                        <p className="text-white/80 max-w-xl mx-auto font-medium mb-8">
                            We're building an adaptive quiz engine that learns from your weak spots and prioritizes the right questions.
                        </p>
                        <Link href="/signup" className="bg-white text-slate-900 font-black rounded-full px-10 py-3 hover:bg-slate-100 transition-colors inline-flex items-center gap-2">
                            Sign Up for Early Access
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

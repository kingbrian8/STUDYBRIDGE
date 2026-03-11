"use client";

import Link from "next/link";
import { Users, BookOpen, Target, Heart, ArrowRight, Zap, GraduationCap, FileText, Globe, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-950 flex flex-col">
            <Navbar />
            
            {/* Hero Section */}
            <header className="pt-32 pb-20 border-b border-white/5 bg-background/50 text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full -z-10 opacity-40 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-cyan rounded-full mix-blend-multiply filter blur-[128px] animate-blob"></div>
                    <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary-orange rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-2000"></div>
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-cyan/10 border border-primary-cyan/20 text-primary-cyan font-bold text-sm mb-6 uppercase tracking-widest">
                        <Globe className="h-4 w-4" />
                        Our Mission
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
                        Bridging Students <br className="hidden sm:block" />
                        to <span className="gradient-text">Success</span>
                    </h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed mb-10">
                        StudyBridge is on a mission to democratize education. We provide equal access to curriculum-aligned educational materials for every South African student, for free, forever.
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        <div className="glass-card p-6 border-white/5 bg-slate-900/40">
                            <h3 className="text-3xl font-black text-primary-cyan mb-1">10k+</h3>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Students</p>
                        </div>
                        <div className="glass-card p-6 border-white/5 bg-slate-900/40">
                            <h3 className="text-3xl font-black text-primary-orange mb-1">500+</h3>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Past Papers</p>
                        </div>
                        <div className="glass-card p-6 border-white/5 bg-slate-900/40">
                            <h3 className="text-3xl font-black text-accent-lime mb-1">95%</h3>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pass Rate</p>
                        </div>
                        <div className="glass-card p-6 border-white/5 bg-slate-900/40">
                            <h3 className="text-3xl font-black text-accent-purple mb-1">100%</h3>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Free Forever</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Our Story / Values Section */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-black text-white mb-6">Why StudyBridge Was Built</h2>
                            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                                <p>
                                    Education is the most powerful weapon which you can use to change the world. However, in South Africa, access to high-quality study materials remains a massive barrier to entry for hundreds of thousands of learners.
                                </p>
                                <p>
                                    We realized that while the syllabus is standardized, the resources available to prepare for exams are severely fractured. Searching for ad-free past papers, up-to-date study guides, and reliable practice tests was difficult and frustrating.
                                </p>
                                <p className="font-medium text-white/90">
                                    StudyBridge solves this. By consolidating verified CAPS-aligned content in one beautifully designed platform, we aim to give every student an equal footing before they sit for an exam.
                                </p>
                            </div>
                        </div>
                        
                        <div className="glass-card p-10 border-primary-cyan/20 relative">
                            <div className="absolute -top-6 -right-6 h-24 w-24 bg-primary-cyan/20 blur-2xl rounded-full"></div>
                            <h3 className="text-2xl font-black text-white mb-8">Our Core Values</h3>
                            
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="h-12 w-12 rounded-full bg-primary-orange/10 flex items-center justify-center shrink-0 border border-primary-orange/20 text-primary-orange">
                                        <Target className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg mb-1">Accessibility Above All</h4>
                                        <p className="text-slate-400 text-sm">Everyone deserves good resources, regardless of socio-economic standing. We will never hide basic educational materials behind a paywall.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-12 w-12 rounded-full bg-accent-lime/10 flex items-center justify-center shrink-0 border border-accent-lime/20 text-accent-lime">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg mb-1">Uncompromising Quality</h4>
                                        <p className="text-slate-400 text-sm">Every past paper, memo, and quiz question is verified to meet Grade 8–12 CAPS frameworks.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-12 w-12 rounded-full bg-accent-purple/10 flex items-center justify-center shrink-0 border border-accent-purple/20 text-accent-purple">
                                        <Zap className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg mb-1">Built for Speed</h4>
                                        <p className="text-slate-400 text-sm">No clunky downloads or unreadable PDFs. We focus on lightweight, rapidly accessible mobile-first interfaces.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Band */}
            <section className="py-20 border-t border-white/5 bg-slate-900/20">
                <div className="mx-auto max-w-4xl px-4 text-center">
                    <Heart className="h-12 w-12 text-primary-cyan mx-auto mb-6" />
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Join the Movement</h2>
                    <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                        Whether you are a student striving for distinctions or a teacher looking to supplement your classes, StudyBridge is here for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/signup" className="btn-primary rounded-full px-10 py-4 font-black flex items-center justify-center gap-2 shadow-neon-cyan">
                            Start Studying Now
                            <ArrowRight className="h-5 w-5" />
                        </Link>
                        <Link href="/past-papers" className="rounded-full px-10 py-4 font-black border border-white/10 text-white hover:bg-white/5 flex items-center justify-center gap-2 transition-all">
                            Browse Past Papers
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

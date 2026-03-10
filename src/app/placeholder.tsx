"use client";

import Link from "next/link";
import { Construction, Home, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PlaceholderPage({ params }: { params: { path: string[] } }) {
    return (
        <main className="min-h-screen bg-slate-950 flex flex-col">
            <Navbar />
            
            <div className="flex-1 flex flex-col items-center justify-center px-4 pt-20">
                <div className="h-24 w-24 rounded-full bg-primary-orange/10 flex items-center justify-center mb-8 border border-primary-orange/20">
                    <Construction className="h-12 w-12 text-primary-orange animate-pulse" />
                </div>
                
                <h1 className="text-5xl md:text-7xl font-black text-white text-center mb-6">
                    Under <br />
                    <span className="gradient-text">Construction</span>
                </h1>
                
                <p className="text-slate-400 text-xl text-center max-w-2xl mb-12 leading-relaxed">
                    We're currently bridging the gap to this section! Our team is hard at work 
                    populating this page with high-quality CAPS resources.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link 
                        href="/" 
                        className="btn-primary rounded-full px-10 py-4 font-bold flex items-center justify-center gap-2 shadow-neon-cyan"
                    >
                        <Home className="h-5 w-5" />
                        Back to Safety
                    </Link>
                    <Link 
                        href="/subjects" 
                        className="rounded-full px-10 py-4 font-bold border border-white/10 text-white hover:bg-white/5 flex items-center justify-center gap-2 transition-all"
                    >
                        Explore Subjects
                        <ChevronRight className="h-5 w-5" />
                    </Link>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                    {[
                        "Live Subject Feeds",
                        "Verified Past Papers",
                        "AI Study Assistant"
                    ].map((item, i) => (
                        <div key={i} className="glass-card p-6 flex items-center gap-4">
                            <div className="h-2 w-2 rounded-full bg-primary-cyan shadow-[0_0_10px_#00d2ff]" />
                            <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}

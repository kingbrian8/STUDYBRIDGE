"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User, BookOpen, Clock, ChevronRight, LayoutDashboard, GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                // If no user, we show demo mode or redirect
                // For now, let's allow viewing the dashboard skeleton
                setUser(null);
            } else {
                setUser(user);
            }
            setLoading(false);
        };
        checkUser();
    }, [supabase, router]);

    return (
        <main className="min-h-screen bg-slate-950 flex flex-col">
            <Navbar />
            
            <div className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <header className="mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-cyan/10 border border-primary-cyan/20 text-primary-cyan font-bold text-sm mb-6">
                            <LayoutDashboard className="h-4 w-4" />
                            Student Portal
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Welcome back, <span className="gradient-text">{user?.user_metadata?.full_name || "Scholar"}</span>!
                        </h1>
                        <p className="text-slate-400 text-lg">Your progress is looking great. Ready for today's lesson?</p>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Stats Summary */}
                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: "Completed Topics", value: "12", icon: BookOpen, color: "text-accent-lime" },
                                { label: "Study Hours", value: "48h", icon: Clock, color: "text-primary-cyan" },
                                { label: "Current Grade", value: "Grade 11", icon: GraduationCap, color: "text-primary-orange" },
                            ].map((stat, i) => (
                                <div key={i} className="glass-card p-6 flex items-center gap-4">
                                    <div className={`h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                                        <stat.icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-slate-500">{stat.label}</p>
                                        <p className="text-2xl font-black text-white">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity */}
                        <div className="lg:row-span-2">
                            <div className="glass-card p-8 h-full">
                                <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                                <div className="space-y-6">
                                    {[
                                        { title: "Mathematics Quiz", date: "2 hours ago", status: "85%" },
                                        { title: "Physical Sciences Note", date: "Yesterday", status: "Read" },
                                        { title: "English Essay Prep", date: "2 days ago", status: "Started" },
                                    ].map((activity, i) => (
                                        <div key={i} className="flex items-center justify-between group cursor-pointer">
                                            <div>
                                                <p className="text-white font-bold group-hover:text-primary-cyan transition-colors">{activity.title}</p>
                                                <p className="text-xs text-slate-500">{activity.date}</p>
                                            </div>
                                            <span className="text-xs font-black bg-white/5 px-2 py-1 rounded text-slate-400">{activity.status}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-8 py-3 rounded-xl border border-white/5 text-sm font-bold text-slate-400 hover:text-white hover:bg-white/5 transition-all">
                                    View Full History
                                </button>
                            </div>
                        </div>

                        {/* Recommended for You */}
                        <div className="lg:col-span-2 glass-card p-8">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold text-white">Recommended for You</h3>
                                <button className="text-primary-cyan text-sm font-bold hover:underline">View All</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    { title: "Algebraic Expressions", sub: "Mathematics", level: "Grade 11", color: "bg-primary-cyan" },
                                    { title: "Newton's Laws", sub: "Physical Sciences", level: "Grade 11", color: "bg-primary-orange" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all cursor-pointer group">
                                        <div className={`h-12 w-12 rounded-xl ${item.color} flex items-center justify-center text-white font-black`}>
                                            {item.sub.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-white font-bold line-clamp-1">{item.title}</p>
                                            <p className="text-xs text-slate-500">{item.sub} • {item.level}</p>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-slate-500 ml-auto group-hover:translate-x-1 transition-transform" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

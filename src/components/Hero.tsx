import Link from "next/link";
import { ArrowRight, Download, PlayCircle } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
            {/* Background decoration */}
            <div className="absolute top-0 -z-10 h-full w-full">
                <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary-cyan/40 blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-primary-orange/30 blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent-lime/20 blur-[150px]" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary-cyan/20 bg-primary-cyan/5 px-4 py-1.5 text-sm font-medium text-primary-cyan mb-8 animate-fade-in">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-cyan opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-cyan"></span>
                    </span>
                    New: Grade 12 Physical Sciences Notes have arrived!
                </div>

                <h1 className="text-5xl md:text-8xl font-black tracking-tight text-white mb-6">
                    Free <span className="gradient-text">CAPS Learning</span> <br />
                    Platform for SA Students
                </h1>

                <p className="mx-auto max-w-2xl text-lg md:text-xl text-slate-400 mb-10">
                    Access study notes, practice quizzes, and past exam papers aligned with the South African curriculum. Bridging students to success.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <Link href="/signup" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 rounded-full px-10 py-5 text-lg font-bold shadow-neon-cyan group">
                        Start Learning
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                        href="/past-papers"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-10 py-5 text-lg font-bold text-white transition-all hover:bg-white/10 hover:border-primary-orange/50"
                    >
                        <Download className="h-5 w-5 text-primary-orange" />
                        Browse Past Papers
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {[
                        { label: "10k+ Students", sub: "Joining monthly", color: "text-primary-cyan" },
                        { label: "500+ Papers", sub: "Available now", color: "text-primary-orange" },
                        { label: "95% Pass Rate", sub: "For active users", color: "text-accent-lime" },
                        { label: "CAPS Aligned", sub: "Official sources", color: "text-white" },
                    ].map((stat, i) => (
                        <div key={i} className="glass-card p-6 text-center group">
                            <div className={`text-2xl font-black mb-1 transition-colors ${stat.color}`}>{stat.label}</div>
                            <div className="text-sm text-slate-500 font-medium">{stat.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

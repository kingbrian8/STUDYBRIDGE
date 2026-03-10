import Link from "next/link";
import { ArrowRight, Download, PlayCircle } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
            {/* Background decoration */}
            <div className="absolute top-0 -z-10 h-full w-full">
                <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-emerald-600/20 blur-[120px]" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-sm font-medium text-blue-400 mb-8 animate-fade-in">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    New: Grade 12 Physical Sciences Notes have arrived!
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
                    Free <span className="gradient-text">CAPS Learning</span> Platform <br className="hidden md:block" />
                    for Grade 8–12 Students
                </h1>

                <p className="mx-auto max-w-2xl text-lg md:text-xl text-slate-400 mb-10">
                    Access study notes, practice quizzes, and past exam papers aligned with the South African curriculum. Everything you need to ace your exams, entirely free.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] group">
                        Start Learning
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <Link
                        href="/past-papers"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
                    >
                        <Download className="h-5 w-5" />
                        Browse Past Papers
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {[
                        { label: "10k+ Students", sub: "Joining monthly" },
                        { label: "500+ Papers", sub: "Available now" },
                        { label: "95% Pass Rate", sub: "For active users" },
                        { label: "CAPS Aligned", sub: "Official sources" },
                    ].map((stat, i) => (
                        <div key={i} className="glass-card p-6 text-center">
                            <div className="text-2xl font-bold text-white mb-1">{stat.label}</div>
                            <div className="text-sm text-slate-400">{stat.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

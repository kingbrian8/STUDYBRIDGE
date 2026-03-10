import { FileText, Lightbulb, Zap, CheckCircle2 } from "lucide-react";

const resources = [
    {
        title: "Formula Sheets",
        desc: "Quick access to all essential formulas for Maths and Physics.",
        icon: Zap,
        count: "25+ Sheets",
    },
    {
        title: "Study Guides",
        desc: "Comprehensive guides covering core concepts and exam tips.",
        icon: FileText,
        count: "40+ Guides",
    },
    {
        title: "Key Exam Tips",
        desc: "Most repeated questions and strategies for tackling finals.",
        icon: Lightbulb,
        count: "100+ Tips",
    },
];

export default function ResourcesSection() {
    return (
        <section className="py-24 bg-slate-950/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            More Than Just <br />
                            <span className="gradient-text">Past Papers</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-8">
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
                                <li key={i} className="flex items-center gap-3 text-slate-300">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="rounded-full bg-white/5 border border-white/10 px-8 py-3 font-semibold text-white hover:bg-white/10 transition-all">
                            Explore All Resources
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        {resources.map((resource, i) => (
                            <div key={i} className="glass-card p-8 flex items-start gap-6 group hover:translate-x-2">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <resource.icon className="h-7 w-7" />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-white">{resource.title}</h3>
                                        <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
                                            {resource.count}
                                        </span>
                                    </div>
                                    <p className="text-slate-400">{resource.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

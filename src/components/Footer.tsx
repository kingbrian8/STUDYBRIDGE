import Link from "next/link";
import { BookOpen, Github, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-white/10 pt-20 pb-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                                <BookOpen className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">StudyBridge</span>
                        </Link>
                        <p className="text-slate-400 max-w-md mb-8">
                            South Africa's leading free learning platform for Grade 8–12.
                            Aligned with the CAPS curriculum to ensure every student has the tools to succeed.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Github, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {["Grades", "Subjects", "Past Papers", "Quizzes", "Tutors"].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="text-slate-400 hover:text-blue-400 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Legal</h4>
                        <ul className="space-y-4">
                            {["Privacy Policy", "Terms of Use", "Cookie Policy", "Contact Us"].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="text-slate-400 hover:text-blue-400 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} StudyBridge. Made with ❤️ for South African Students.
                    </p>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <Mail className="h-4 w-4" />
                        hello@studybridge.co.za
                    </div>
                </div>
            </div>
        </footer>
    );
}

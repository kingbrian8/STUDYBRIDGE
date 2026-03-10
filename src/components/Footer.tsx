import Link from "next/link";
import Image from "next/image";
import { Github, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/5 pt-20 pb-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Image
                                src="/logo.png"
                                alt="StudyBridge"
                                width={150}
                                height={40}
                                className="object-contain"
                            />
                        </Link>
                        <p className="text-slate-400 max-w-md mb-8 font-medium">
                            South Africa's leading free learning platform for Grade 8–12.
                            Bridging students to success with CAPS-aligned resources.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Github, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-primary-cyan hover:border-primary-cyan transition-all">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black mb-6 uppercase tracking-wider text-xs">Quick Links</h4>
                        <ul className="space-y-4">
                            {["Grades", "Subjects", "Past Papers", "Quizzes", "Tutors"].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="text-slate-400 hover:text-primary-cyan transition-colors font-medium">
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
                    <p className="text-slate-500 text-sm font-medium">
                        © {new Date().getFullYear()} StudyBridge. Made with ❤️ for South African Students.
                    </p>
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-bold group">
                        <Mail className="h-4 w-4 transition-colors group-hover:text-primary-orange" />
                        <span className="group-hover:text-primary-cyan transition-colors">hello@studybridge.co.za</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

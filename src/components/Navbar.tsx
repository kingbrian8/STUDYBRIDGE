"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, BookOpen, User } from "lucide-react";

const navigation = [
    { name: "Home", href: "/" },
    { name: "Grades", href: "/grades" },
    { name: "Subjects", href: "/subjects" },
    { name: "Past Papers", href: "/past-papers" },
    { name: "Quizzes", href: "/quizzes" },
    { name: "Resources", href: "/resources" },
    { name: "About", href: "/about" },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/50 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 transition-transform group-hover:scale-110">
                                <BookOpen className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">StudyBridge</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-white transition-all hover:bg-white/10"
                        >
                            <User className="h-4 w-4" />
                            Dashboard
                        </Link>
                        <button className="rounded-full bg-blue-600 px-6 py-1.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                            Start Studying
                        </button>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-white/5 hover:text-white"
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-white/10 bg-slate-950/90 px-2 pb-3 pt-2">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="mt-4 flex flex-col gap-2 px-3">
                        <Link
                            href="/dashboard"
                            className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 py-2 text-sm font-medium text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <User className="h-4 w-4" />
                            Dashboard
                        </Link>
                        <button className="rounded-md bg-blue-600 py-2 text-sm font-semibold text-white">
                            Start Studying
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}

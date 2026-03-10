import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GradesSection from "@/components/GradesSection";
import SubjectsSection from "@/components/SubjectsSection";
import ResourcesSection from "@/components/ResourcesSection";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-950">
            <Navbar />
            <Hero />
            <GradesSection />
            <SubjectsSection />
            <ResourcesSection />
            <Footer />
        </main>
    );
}

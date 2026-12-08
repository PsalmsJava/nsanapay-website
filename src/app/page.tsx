// src/app/page.tsx
import { MotionProvider, ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureChapters } from "@/components/FeatureChapters";
import { MaterialsSection } from "@/components/MaterialsSection";
import { AudiencePillars } from "@/components/AudiencePillars";
import { AppShowcase } from "@/components/AppShowcase";
import { WhyNsanaPay } from "@/components/WhyNsanaPay";
import { AboutUs } from "@/components/AboutUs";
import { Team } from "@/components/Team";
import { FaqSection } from "@/components/FaqSection";
import { PartnershipBand } from "@/components/PartnershipBand";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <MotionProvider>
            <ScrollProgressBar />
            <main className="min-h-screen bg-canvas dark:bg-surface-dark text-ink dark:text-[#F4F6F3] overflow-x-clip">
                <Navbar />
                <Hero />
                <FeatureChapters />
                <MaterialsSection />
                <AudiencePillars />
                <AppShowcase />
                <WhyNsanaPay />
                <AboutUs />
                <Team />
                <FaqSection />
                <PartnershipBand />
                <ContactSection />
                <Footer />
            </main>
        </MotionProvider>
    );
}

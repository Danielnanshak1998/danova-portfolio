import { CardBackdrop } from "@/components/CardBackdrop";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { AgensiSpotlight } from "@/components/AgensiSpotlight";
import { ServicesAndAbout } from "@/components/ServicesAndAbout";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col text-slate-100">
      <CardBackdrop />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectShowcase />
        <AgensiSpotlight />
        <ServicesAndAbout />
      </main>
      <ContactSection />
    </div>
  );
}
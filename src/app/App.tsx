import { HeroSection } from "@/app/components/HeroSection";
import { AboutSection } from "@/app/components/AboutSection";
import { ProjectsSection } from "@/app/components/ProjectsSection";
import { TechStackSection } from "@/app/components/TechStackSection";
import { DifferentialsSection } from "@/app/components/DifferentialsSection";
import { ContactSection } from "@/app/components/ContactSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechStackSection />
      <DifferentialsSection />
      <ContactSection />
    </div>
  );
}

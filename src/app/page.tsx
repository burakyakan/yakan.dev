import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import HashCleaner from "@/components/HashCleaner";

function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-16 px-6 py-12 sm:py-16">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <HashCleaner />
    </div>
  );
}

export default Home

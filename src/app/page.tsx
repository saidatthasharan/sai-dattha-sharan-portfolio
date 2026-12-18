import { HeroSection } from "@/components/HeroSection";
import { ProfileSection } from "@/components/ProfileSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProfileSection />
      <ExperienceSection />
      <ProjectsSection />
      <ArchitectureSection />
      <CapabilitiesSection />
      <ContactSection />
    </>
  );
}

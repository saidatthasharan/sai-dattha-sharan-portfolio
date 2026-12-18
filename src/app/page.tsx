import { HeroSection } from "@/components/HeroSection";
import { ProfileSection } from "@/components/ProfileSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProductThinkingSection } from "@/components/ProductThinkingSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { AchievementsEducationSection } from "@/components/AchievementsEducationSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProfileSection />
      <ProjectsSection />
      <ExperienceSection />
      <ProductThinkingSection />
      <ArchitectureSection />
      <CapabilitiesSection />
      <AchievementsEducationSection />
      <ContactSection />
    </>
  );
}

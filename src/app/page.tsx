
import { AboutSection } from "@/components/sections/about-section";
import { ContactCTA } from "@/components/sections/contact-cta";
import { DevelopmentApproach } from "@/components/sections/development-approach";
import { HeroSection } from "@/components/sections/hero-section";
import { SelectedWork } from "@/components/sections/selected-work";
import { ServicesSection } from "@/components/sections/services-section";
import { TechnicalExpertise } from "@/components/sections/technical-expertise";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedWork />
      <TechnicalExpertise />
      <ServicesSection />
      <AboutSection />
      <DevelopmentApproach />
      <ContactCTA />
    </>
  );
}

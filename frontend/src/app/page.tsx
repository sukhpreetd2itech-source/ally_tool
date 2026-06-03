// import { AccessibilityBar } from "@/components/marketing/accessibility-bar";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { AboutSection } from "@/components/marketing/sections/about-section";
import { BlogsSection } from "@/components/marketing/sections/blogs-section";
import { CertificationsSection } from "@/components/marketing/sections/certifications-section";
import { ClientsSection } from "@/components/marketing/sections/clients-section";
import { CompliancesSection } from "@/components/marketing/sections/compliances-section";
import { CtaSection } from "@/components/marketing/sections/cta-section";
import { HeroSection } from "@/components/marketing/sections/hero-section";
import { IndustriesSection } from "@/components/marketing/sections/industries-section";
import { LeadershipSection } from "@/components/marketing/sections/leadership-section";
import { MilestonesSection } from "@/components/marketing/sections/milestones-section";
import { ServicesSection } from "@/components/marketing/sections/services-section";
import { TestimonialsSection } from "@/components/marketing/sections/testimonials-section";
import { WhyChooseSection } from "@/components/marketing/sections/why-choose-section";

export default function Home() {
  return (
    <>
      {/* <AccessibilityBar /> */}
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CertificationsSection />
        <ServicesSection />
        <ClientsSection />
        <TestimonialsSection />
        <CompliancesSection />
        <IndustriesSection />
        <BlogsSection />
        <MilestonesSection />
        <WhyChooseSection />
        <LeadershipSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}

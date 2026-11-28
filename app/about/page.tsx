import { shareMetadata } from "@/lib/site";
import { CompanyProfileHero } from "@/components/about/company-profile-hero";
import {
  AboutIntroductionSection,
  AboutVisionMissionSection,
  AboutCoreValuesSection,
  AboutSisterCompaniesSection,
  AboutInternationalNetworkSection,
  AboutWhyPartnerSection,
  AboutOfficesSection,
} from "@/components/about/about-corporate-sections";
import { MobileBottomActionDock } from "@/components/shared/marketing-sections";

export const metadata = shareMetadata(
  "/about",
  "Company Profile - BizLink Qatar",
  "Official Company Profile of Biz Link Trading and Contracting Services WLL under Pathas Group of Companies. Our purpose, leadership, international corridors, and enterprise divisions in Qatar since 2010.",
);

export default function AboutPage() {
  return (
    <main id="main-content" className="pb-16 md:pb-0 bg-[#071525] overflow-x-clip">
      {/* Phase 3: Company Profile Corporate Hero */}
      <CompanyProfileHero />

      {/* Phase 4: About BizLink (Structured Editorial Introduction) */}
      <AboutIntroductionSection />

      {/* Phase 5: Vision & Mission (Balanced Editorial Panels) */}
      <AboutVisionMissionSection />

      {/* Phase 6: Five Core Values (Five Equal Columns) */}
      <AboutCoreValuesSection />

      {/* Phase 7: Sister Concern Companies (International Group Portfolio) */}
      <AboutSisterCompaniesSection />

      {/* Phase 8 & 9: International Network & Company Facts Strip */}
      <AboutInternationalNetworkSection />

      {/* Phase 10: Why Partner With BizLink? (Consolidated, No Duplicate Intro) */}
      <AboutWhyPartnerSection />

      {/* Phase 11: Visit Our Doha Offices (Head Office & Typing Centre + Map) */}
      <AboutOfficesSection />

      {/* Mobile Sticky Action Dock */}
      <MobileBottomActionDock />
    </main>
  );
}

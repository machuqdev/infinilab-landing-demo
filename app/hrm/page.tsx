"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HrmHero from "@/components/hrm/HrmHero";
import HrmEcosystemOverview from "@/components/hrm/HrmEcosystemOverview";
import HrmRecruitmentDeepDive from "@/components/hrm/HrmRecruitmentDeepDive";
import HrmOperationsSection from "@/components/hrm/HrmOperationsSection";
import HrmTechArchitecture from "@/components/hrm/HrmTechArchitecture";
import HrmInteractiveShowcase from "@/components/hrm/HrmInteractiveShowcase";
import HrmCtaSection from "@/components/hrm/HrmCtaSection";

export default function HrmLandingPage() {
  return (
    <main className="bg-[#0B1220] text-slate-100 font-sans min-h-screen selection:bg-blue-500 selection:text-white">
      <Header />
      <HrmHero />
      <HrmEcosystemOverview />
      <HrmRecruitmentDeepDive />
      <HrmOperationsSection />
      <HrmTechArchitecture />
      <HrmInteractiveShowcase />
      <HrmCtaSection />
      <Footer />
    </main>
  );
}


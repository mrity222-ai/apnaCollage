import CertificateSection from "@/components/landing/certificate";
import CurriculumSection from "@/components/landing/curriculum";
import FaqSection from "@/components/landing/faq";
import FinalCta from "@/components/landing/final-cta";
import Footer from "@/components/landing/footer";
import HeroSection from "@/components/landing/hero-section";
import ProjectsShowcase from "@/components/landing/projects";
import SocialProof from "@/components/landing/social-proof";
import SuccessStories from "@/components/landing/success-stories";
import SalePopup from "@/components/sale-popup";
import SocialProofToast from "@/components/social-proof-toast";
import StickyCta from "@/components/sticky-cta";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <HeroSection />
        <SocialProof />
        <CurriculumSection />
        <ProjectsShowcase />
        <SuccessStories />
        <CertificateSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <SalePopup />
      <SocialProofToast />
    </div>
  );
}

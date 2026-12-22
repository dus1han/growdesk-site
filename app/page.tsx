import { PageMotion } from "@/components/motion/PageMotion";
import { AiSection } from "@/components/site/AiSection";
import { Demo } from "@/components/site/Demo";
import { Faq } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Modules } from "@/components/site/Modules";
import { Pricing } from "@/components/site/Pricing";
import { TrialModal } from "@/components/site/TrialModal";
import { Why } from "@/components/site/Why";

export default function Home() {
  return (
    <>
      <PageMotion />
      <Header />
      <main>
        <Hero />
        <Modules />
        <AiSection />
        <Why />
        <Demo />
        <HowItWorks />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <TrialModal />
    </>
  );
}

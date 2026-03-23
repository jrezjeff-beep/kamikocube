import { useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/kamiko/AnnouncementBar";
import { Header } from "@/components/kamiko/Header";
import { Hero } from "@/components/kamiko/Hero";
import { ProblemSection } from "@/components/kamiko/ProblemSection";
import { WhySection } from "@/components/kamiko/WhySection";
import { PullQuoteSection } from "@/components/kamiko/PullQuoteSection";
import { ProductImageBreak } from "@/components/kamiko/ProductImageBreak";
import { BenefitsSection } from "@/components/kamiko/BenefitsSection";
import { HowItWorks } from "@/components/kamiko/HowItWorks";
import { LifestyleSection } from "@/components/kamiko/LifestyleSection";
import { ComparisonSection } from "@/components/kamiko/ComparisonSection";
import { HonestComparisonSection } from "@/components/kamiko/HonestComparisonSection";
import { FounderSection } from "@/components/kamiko/FounderSection";
import { FAQSection } from "@/components/kamiko/FAQSection";
import { FinalCTA } from "@/components/kamiko/FinalCTA";
import { Footer } from "@/components/kamiko/Footer";
import { ProductPage } from "@/components/kamiko/ProductPage";

const Index = () => {
  const [page, setPage] = useState<"home" | "product">(
    window.location.hash === "#product" ? "product" : "home"
  );

  const navigate = (p: "home" | "product") => {
    setPage(p);
    window.scrollTo(0, 0);
    window.history.pushState(null, "", p === "product" ? "#product" : "#");
  };

  useEffect(() => {
    const handler = () => {
      setPage(window.location.hash === "#product" ? "product" : "home");
    };
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  return (
    <div className="min-h-screen">
      <AnnouncementBar />
      <Header onNavigate={navigate} />

      {page === "home" ? (
        <main className="animate-fade-in">
          <Hero onBuy={() => navigate("product")} />
          <ProblemSection />
          <WhySection />
          <PullQuoteSection />
          <ProductImageBreak />
          <BenefitsSection />
          <HowItWorks onBuy={() => navigate("product")} />
          <HonestComparisonSection />
          <LifestyleSection />
          {/* ComparisonSection removed - replaced by HonestComparisonSection */}
          <FounderSection />
          <FAQSection />
          <FinalCTA onBuy={() => navigate("product")} />
        </main>
      ) : (
        <main>
          <ProductPage />
        </main>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
};

export default Index;

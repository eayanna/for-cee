import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import ReasonsSection from "@/components/ReasonsSection";
import MemoriesSection from "@/components/MemoriesSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <FloatingHearts />
      <HeroSection />
      <ReasonsSection />
      <MemoriesSection />
      <LoveLetterSection />
      <Footer />
    </main>
  );
};

export default Index;

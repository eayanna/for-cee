import FloatingHearts from "@/components/FloatingHearts";
import AskSection from "@/components/AskSection";
import ReasonsWhySection from "@/components/ReasonsWhySection";
import PromisesSection from "@/components/PromisesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <FloatingHearts />
      <AskSection />
      <ReasonsWhySection />
      <PromisesSection />
      <Footer />
    </main>
  );
};

export default Index;

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PrimeraVisita from "@/components/PrimeraVisita";
import SobreNosotros from "@/components/SobreNosotros";
import TransformacionesSlider from "@/components/TransformacionesSlider";
import StatsSection from "@/components/StatsSection";
import QuienesSomos from "@/components/QuienesSomos";
import Testimonios from "@/components/Testimonios";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppChatWidget from "@/components/WhatsAppChatWidget";
import { useState } from "react";

const Index = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <QuienesSomos />
        <ServicesSection />
        <TransformacionesSlider />
        <PrimeraVisita />
        <Testimonios />
        <SobreNosotros />
        <StatsSection />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton onChatToggle={() => setIsChatOpen(!isChatOpen)} />
      <WhatsAppChatWidget isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
    </div>
  );
};

export default Index;

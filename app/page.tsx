// app/page.tsx
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DramasSection from "@/components/DramasSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-[#090909] text-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DramasSection />
      <Footer />
    </main>
  );
}
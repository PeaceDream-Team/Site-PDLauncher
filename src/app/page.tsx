import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import FeatureShowcase from "@/components/ui/FeatureShowcase";
import Download from "@/components/sections/Download";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="relative flex-1">
      <div className="fixed inset-0 -z-20 dot-grid" />
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="glow absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-accent/40" />
        <div className="glow absolute top-[38%] -left-48 h-[420px] w-[420px] rounded-full bg-accent/25" />
        <div className="glow absolute top-[68%] -right-48 h-[420px] w-[420px] rounded-full bg-accent/25" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <FeatureShowcase />
        <Download />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

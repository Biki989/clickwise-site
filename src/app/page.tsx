import { MotionProvider } from "@/components/animations/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SpiralGallery } from "@/components/sections/SpiralGallery";
import { Services } from "@/components/sections/Services";
import { WhyClickwise } from "@/components/sections/WhyClickwise";
import { Process } from "@/components/sections/Process";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <MotionProvider>
      <Navbar />
      <main>
        <Hero />
        <SpiralGallery />
        <Services />
        <WhyClickwise />
        <Process />
        <FinalCTA />
      </main>
    </MotionProvider>
  );
}

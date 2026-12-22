import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { KitchenTourSection } from "@/components/KitchenTourSection";
import { MenuTeaser } from "@/components/MenuTeaser";
import { Navbar } from "@/components/Navbar";
import { PhilosophySection } from "@/components/PhilosophySection";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <PhilosophySection />
      <MenuTeaser />
      <KitchenTourSection />
      <Footer />
    </main>
  );
}

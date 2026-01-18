import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Collection } from "@/components/sections/Collection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <Hero />
      <Collection />
      <Footer />
    </main>
  );
}

import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Brands } from "@/components/sections/Brands";
import { Collection } from "@/components/sections/Collection";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <Hero />
      <Brands />
      <Collection />
      <Contact />
      <Footer />
    </main>
  );
}

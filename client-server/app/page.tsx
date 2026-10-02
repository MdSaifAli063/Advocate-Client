import { Navbar } from "@/src/components/Navbar";
import { Hero } from "@/src/components/Hero";
import { About } from "@/src/components/About";
import { PracticeAreas } from "@/src/components/PracticeAreas";
import { WhyChooseMe } from "@/src/components/WhyChooseMe";
import { Experience } from "@/src/components/Experience";
import { Testimonials } from "@/src/components/Testimonials";
import { FAQ } from "@/src/components/FAQ";
import { ContactSection } from "@/src/components/ContactSection";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#FAF8F5] overflow-x-hidden">
      {/* 1. Sticky Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Counsel */}
        <About />

        {/* 4. Practice Areas */}
        <PracticeAreas />

        {/* 5. Why Choose Me */}
        <WhyChooseMe />

        {/* 6. Experience & Education Timeline */}
        <Experience />

        {/* 7. Client Testimonials */}
        <Testimonials />

        {/* 8. Frequently Asked Questions */}
        <FAQ />

        {/* 9. Contact & Consultation Form */}
        <ContactSection />
      </main>

      {/* 10. Footer with Legal Disclaimer & Demo Ribbon */}
      <Footer />

      {/* Persistent Floating WhatsApp Action */}
      <WhatsAppButton />
    </div>
  );
}

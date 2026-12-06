import { Navbar } from "@/src/components/Navbar";
import { Hero } from "@/src/components/Hero";
import { About } from "@/src/components/About";
import { PracticeAreas } from "@/src/components/PracticeAreas";
import { WhyChooseMe } from "@/src/components/WhyChooseMe";
import { DigitalPracticeShowcase } from "@/src/components/DigitalPracticeShowcase";
import { Experience } from "@/src/components/Experience";
import { Testimonials } from "@/src/components/Testimonials";
import { FAQ } from "@/src/components/FAQ";
import { ContactSection } from "@/src/components/ContactSection";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { siteConfig } from "@/src/data/siteConfig";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* 1. Sticky Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Counsel */}
        <About />

        {/* 4. Practice Areas */}
        <PracticeAreas />

        {/* 5. Digital Law Practice Platform Showcase & Live Enquiry Tracking */}
        <DigitalPracticeShowcase />

        {/* 6. The Chambers Standard / Why Choose Me */}
        <WhyChooseMe />

        {/* 7. Experience & Education Timeline */}
        <Experience />

        {/* 8. Client Testimonials */}
        <Testimonials />

        {/* 9. Frequently Asked Questions */}
        <FAQ />

        {/* 10. Contact, Consultation & Appointment Request */}
        <ContactSection />
      </main>

      {/* 11. Footer with Legal Disclaimer & Quick Links */}
      <Footer />

      {/* Persistent Floating WhatsApp Action */}
      <WhatsAppButton />
    </div>
  );
}

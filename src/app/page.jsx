'use client';

// Components
import HeroSection from '@/components/HeroSection';
import Section2 from '@/components/Section2';
import Section3Specs from '@/components/Section3Specs';
import Section4EngineSound from '@/components/Section4EngineSound';
import Section5Gallery from '@/components/Section5Gallery';
import Section8Technology from '@/components/Section8Technology';
import Section9Details from '@/components/Section9Details';
import Section10CTA from '@/components/Section10CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-black-pure text-white-pure overflow-hidden">
      {/* Content */}
      <div className="w-full">
        {/* Hero Section */}
        <HeroSection />

        {/* Section 2: Engineered Without Compromise */}
        <Section2 />

        {/* Section 3: Specifications */}
        <Section3Specs />

        {/* Section 4: Engine Sound */}
        <Section4EngineSound />

        {/* Section 5: Premium Gallery */}
        <Section5Gallery />

        {/* Section 8: Technology */}
        <Section8Technology />

        {/* Section 9: Details */}
        <Section9Details />

        {/* Section 10: CTA Final */}
        <Section10CTA />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}

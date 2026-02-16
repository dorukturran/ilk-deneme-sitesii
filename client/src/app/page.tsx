'use client';

import Hero from '@/components/Hero';
import ReferenceMarquee from '@/components/ReferenceMarquee';
import WhoWeAre from '@/components/WhoWeAre';
import ServicesShowcase from '@/components/ServicesShowcase';
import PartnersGrid from '@/components/PartnersGrid';
import RecentWork from '@/components/RecentWork';
import CorporateSolutionsList from '@/components/CorporateSolutionsList';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <main className="bg-[#0A0C10] text-white">

      {/* 1. Hero Section (Video Background & Dynamic Content) */}
      <Hero />

      {/* 2. Reference Marquee (Infinite Loop - Thin Strip) */}
      <ReferenceMarquee />

      {/* 3. Who We Are Section (Text & Partners Grid) */}
      <WhoWeAre />

      {/* 4. Services Showcase (Left Title, Right Grid) */}
      <ServicesShowcase />

      {/* 4. Corporate Solutions List */}
      <CorporateSolutionsList />

      {/* 5. Recent Work (Projects Gallery) */}
      <RecentWork />

      {/* 6. Partners Grid */}
      <PartnersGrid />


      {/* 7. CTA Section */}
      <CTASection />
    </main>
  );
}

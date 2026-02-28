"use client";

import { HeroSection } from "@/components/landing/hero-section";
import { FeatureSteps } from "@/components/landing/feature-steps";
import { StatsSection } from "@/components/landing/stats-section";
import { BenefitsSection } from "@/components/landing/benefits-section";
import { CtaSection } from "@/components/landing/cta-section";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 -z-20" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl -z-10" />

      {/* Hero */}
      <section className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-3xl">
          <HeroSection />
          <FeatureSteps />
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <StatsSection />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <BenefitsSection />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <CtaSection />
        </div>
      </section>
    </div>
  );
}

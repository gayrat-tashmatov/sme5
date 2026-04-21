'use client';

import { Badge } from '@/components/ui/Badge';
import { HeroHome } from '@/components/sections/HeroHome';
import { StatsBand } from '@/components/sections/StatsBand';
import { ModuleCardGrid } from '@/components/sections/ModuleCardGrid';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { RoadmapTimeline } from '@/components/sections/RoadmapTimeline';
import { PartnersGrid } from '@/components/sections/PartnersGrid';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { PRIORITY_MODULES, QUEUE_MODULES } from '@/lib/data/modules';
import { useT } from '@/lib/i18n';

export default function Home() {
  const t = useT();
  return (
    <>
      <HeroHome />

      <StatsBand />

      {/* 6 priority modules */}
      <section className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-10 md:mb-12">
          <Badge variant="priority" className="mb-4">{t('home.priority.eyebrow')}</Badge>
          <h2 className="text-balance">{t('home.priority.title')}</h2>
          <p className="mt-3 text-lg text-pretty">{t('home.priority.subtitle')}</p>
        </div>
        <ModuleCardGrid modules={PRIORITY_MODULES} variant="priority" />
      </section>

      {/* How it works */}
      <HowItWorks />

      {/* 9 queue modules */}
      <section className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-10 md:mb-12">
          <Badge variant="queue" className="mb-4">{t('home.queue.eyebrow')}</Badge>
          <h2 className="text-balance">{t('home.queue.title')}</h2>
          <p className="mt-3 text-lg text-pretty">{t('home.queue.subtitle')}</p>
        </div>
        <ModuleCardGrid modules={QUEUE_MODULES} variant="queue" />
      </section>

      {/* Roadmap */}
      <RoadmapTimeline />

      {/* Partners */}
      <PartnersGrid />

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}

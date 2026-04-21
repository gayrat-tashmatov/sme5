'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { LetterBadge } from '@/components/ui/LetterBadge';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/cn';
import type { ModuleMeta } from '@/lib/types';

interface ModuleCardGridProps {
  modules: ModuleMeta[];
  variant: 'priority' | 'queue';
  columns?: 3 | 2;
}

export function ModuleCardGrid({ modules, variant, columns = 3 }: ModuleCardGridProps) {
  const t = useT();
  const grid = columns === 2
    ? 'grid md:grid-cols-2 gap-4'
    : 'grid md:grid-cols-2 lg:grid-cols-3 gap-4';
  return (
    <div className={grid}>
      {modules.map((m, i) => (
        <motion.div
          key={m.slug}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, delay: i * 0.04, ease: 'easeOut' }}
        >
          <Link href={m.href} className="block h-full focus-ring rounded-xl">
            <Card hover className={cn('h-full flex flex-col', variant === 'queue' && 'bg-bg-band/60')}>
              <div className="flex items-start gap-4">
                {m.letter ? (
                  <LetterBadge letter={m.letter} size="md" variant="gold" />
                ) : (
                  <div className="h-10 w-10 rounded-full border border-ink-line flex items-center justify-center text-ink-muted bg-bg-white">
                    <Icon name={m.iconName} className="h-5 w-5" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-[17px] leading-snug">{t(m.titleKey)}</CardTitle>
                  <CardDescription className="mt-1.5 text-[13px] leading-relaxed">
                    {t(m.descKey)}
                  </CardDescription>
                </div>
              </div>
              <div className="flex-1" />
              <div className="mt-5 flex items-center justify-between">
                <Badge variant={variant === 'priority' ? 'priority' : 'queue'}>
                  {t(variant === 'priority' ? 'ui.priority-deadline' : m.phase)}
                </Badge>
                <span className="text-sm text-gold font-medium flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  {t('ui.open')} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

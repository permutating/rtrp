'use client';

import { motion } from 'framer-motion';
import { HardDrive, Zap, Server, Search } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import challengesData from '@/data/challenges.json';
import type { ChallengesData, ChallengeCategory } from '@/types';

const data = challengesData as ChallengesData;

const CATEGORY_CONFIG: Record<ChallengeCategory, { label: string; color: string; icon: React.FC<{ size?: number }> }> = {
  hardware: { label: 'Hardware', color: 'var(--orange)', icon: HardDrive },
  training: { label: 'Training', color: 'var(--blue)', icon: Zap },
  infrastructure: { label: 'Infrastructure', color: 'var(--purple)', icon: Server },
  research: { label: 'Research', color: 'var(--teal)', icon: Search },
};

export default function EngineeringChallenges() {
  return (
    <section id="challenges" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Engineering Challenges"
          title="Problem → Cause → Solution"
          subtitle="Real engineering challenges encountered during implementation, their root causes, and how we resolved them."
        />

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}
          className="challenges-grid"
        >
          {data.challenges.map((ch, i) => {
            const catCfg = CATEGORY_CONFIG[ch.category];
            const Icon = catCfg.icon;
            return (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
                className="card"
                style={{ padding: '22px', position: 'relative', overflow: 'hidden' }}
              >
                {/* Category accent line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: catCfg.color,
                  }}
                />

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <h3 style={{ fontSize: '14px', margin: 0, color: 'var(--text-primary)', fontWeight: 700, flex: 1, paddingRight: '8px' }}>
                    {ch.challenge}
                  </h3>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: catCfg.color + '15',
                      border: `1px solid ${catCfg.color}30`,
                      padding: '4px 8px',
                      borderRadius: '5px',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={11} />
                    <span style={{ fontSize: '10px', fontWeight: 700, color: catCfg.color, letterSpacing: '0.04em' }}>
                      {catCfg.label}
                    </span>
                  </div>
                </div>

                {/* Cause */}
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--orange)', marginBottom: '4px' }}>
                    Root Cause
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{ch.cause}</div>
                </div>

                {/* Arrow */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0', color: 'var(--text-tertiary)' }}>
                  <div style={{ height: '1px', flex: 1, background: 'var(--border)' }} />
                  <span style={{ fontSize: '11px', fontWeight: 600, color: catCfg.color }}>→ Solution</span>
                  <div style={{ height: '1px', flex: 1, background: 'var(--border)' }} />
                </div>

                {/* Solution */}
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{ch.solution}</div>
                </div>

                {/* Impact */}
                <div
                  style={{
                    padding: '8px 12px',
                    background: catCfg.color + '0D',
                    border: `1px solid ${catCfg.color}25`,
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: catCfg.color,
                    fontWeight: 500,
                  }}
                >
                  ✓ {ch.impact}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .challenges-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

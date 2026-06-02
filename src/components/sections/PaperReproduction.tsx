'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const WORKFLOW_STEPS = [
  { id: 'data', label: 'EMBER Dataset', sub: '100 classes, 11 tasks', color: '#9CA3AF' },
  { id: 'feat', label: 'Feature Extraction', sub: 'PCA → 256-dim', color: '#9CA3AF' },
  { id: 'gan', label: 'GAN Training', sub: 'WGAN-GP per task', color: '#EA580C' },
  { id: 'filter', label: 'L1_C_Mean Filter', sub: 'Centroid selection', color: '#EA580C' },
  { id: 'replay', label: 'Replay & Train', sub: 'Mixed batch CL', color: '#2563EB' },
];

const COMPONENTS = [
  { label: 'GAN Replay', desc: 'Unconditional WGAN-GP generates synthetic feature vectors of past classes.', status: 'reproduced' },
  { label: 'L1_C_Mean Selection', desc: 'Filters synthetic samples by L1 distance to class centroids for quality control.', status: 'reproduced' },
  { label: 'Feature Matching Loss', desc: 'Aligns intermediate discriminator activations of real and synthetic samples.', status: 'reproduced' },
  { label: 'Dynamic Class Expansion', desc: 'Classifier output head grows as new malware families are introduced per task.', status: 'reproduced' },
  { label: 'Continual Learning Protocol', desc: '11 sequential tasks, 10 new classes each. Evaluated on all seen classes after each task.', status: 'reproduced' },
  { label: 'Centroid Bug Fix', desc: 'Fixed normalization mismatch in centroid computation — not in original paper.', status: 'fixed' },
];

export default function PaperReproduction() {
  return (
    <section id="reproduction" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Paper Reproduction"
          title="Reproducing MalCL (AAAI 2025)"
          subtitle="Before proposing our extension, we faithfully reproduced the original MalCL paper. This section documents our implementation of all core components, establishing a rigorous baseline."
        />

        {/* Workflow diagram */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="chart-container" style={{ padding: '28px 32px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '20px' }}>
              Paper Training Pipeline
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0',
                overflowX: 'auto',
                paddingBottom: '8px',
              }}
            >
              {WORKFLOW_STEPS.map((step, i) => (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', flex: i < WORKFLOW_STEPS.length - 1 ? '1' : '0' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '6px',
                      minWidth: '110px',
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background: step.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      {i + 1}
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{step.label}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{step.sub}</div>
                    </div>
                  </div>
                  {i < WORKFLOW_STEPS.length - 1 && (
                    <div style={{ height: '2px', flex: 1, background: 'var(--border)', margin: '0 8px', minWidth: '24px', marginBottom: '28px' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Components grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
          }}
          className="components-grid"
        >
          {COMPONENTS.map((comp, i) => (
            <motion.div
              key={comp.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="card"
              style={{ padding: '18px 20px' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', flex: 1, paddingRight: '8px' }}>
                  {comp.label}
                </div>
                <CheckCircle2
                  size={16}
                  style={{ color: comp.status === 'fixed' ? 'var(--orange)' : 'var(--teal)', flexShrink: 0, marginTop: '1px' }}
                />
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{comp.desc}</div>
              <div style={{ marginTop: '10px' }}>
                <span
                  className={`badge ${comp.status === 'fixed' ? 'badge-orange' : 'badge-teal'}`}
                >
                  {comp.status === 'fixed' ? 'Bug Fixed' : 'Reproduced'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Baseline result callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.4 }}
          style={{
            marginTop: '28px',
            padding: '20px 24px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Reproduction Baseline Result
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Our faithful reproduction of the paper method achieved <strong>41.2% mean accuracy</strong> across 11 tasks.
              The paper reports 54.5%. This gap triggered our root cause investigation.
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--orange)', letterSpacing: '-0.04em' }}>41.2%</div>
            <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Our Reproduction</div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .components-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .components-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

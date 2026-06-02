'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const JOURNEY_STEPS = [
  {
    id: 'impl',
    label: 'Implemented Paper',
    status: 'done',
    detail: 'We reproduced all components of the MalCL paper: WGAN-GP generator, L1_C_Mean filtering, dynamic classifier, and the 11-task continual learning protocol.',
    color: '#2563EB',
  },
  {
    id: 'poor1',
    label: 'Poor Accuracy (~8%)',
    status: 'problem',
    detail: 'Initial results showed ~8% mean accuracy — far below the paper\'s 54.5%. Something was fundamentally broken.',
    color: '#EA580C',
  },
  {
    id: 'bug',
    label: 'Found Centroid Bug',
    status: 'found',
    detail: 'The L1_C_Mean centroids were computed on raw un-normalized features. During inference, features were normalized. This mismatch caused incorrect centroid distances and wrong sample filtering.',
    color: '#EA580C',
  },
  {
    id: 'fixed',
    label: 'Fixed the Bug',
    status: 'done',
    detail: 'Applied the same normalization pipeline to centroid computation. Accuracy immediately jumped to 41.2%. But still well below 54.5% target.',
    color: '#2563EB',
  },
  {
    id: 'poor2',
    label: 'Accuracy Still Poor (41.2%)',
    status: 'problem',
    detail: 'Even after fixing the centroid bug, mean accuracy was 41.2%. This was better than 8% but still 13+ points below the paper target. A deeper issue existed.',
    color: '#EA580C',
  },
  {
    id: 'quality',
    label: 'Measured GAN Quality',
    status: 'analysis',
    detail: 'We computed FID scores and visualized t-SNE projections of generated samples. GAN quality was acceptable — generated samples clustered reasonably near real data.',
    color: '#7C3AED',
  },
  {
    id: 'gan_ok',
    label: 'GAN Quality Acceptable',
    status: 'finding',
    detail: 'GAN quality was not the bottleneck. Generated feature vectors were plausible. The problem was not generation quality — it was what happened AFTER generation.',
    color: '#7C3AED',
  },
  {
    id: 'ambiguity',
    label: '⚡ Class Ambiguity Identified',
    status: 'key',
    detail: 'The root cause: unconditional GANs generate unlabeled samples. L1_C_Mean assigns labels by proximity to class centroids — but at 100 classes, centroids overlap. Mislabeled replay samples actively teach the wrong associations, degrading accuracy.',
    color: '#EA580C',
  },
  {
    id: 'design',
    label: 'Designed Conditional GAN',
    status: 'done',
    detail: 'Solution: condition the GAN on class labels. The generator receives noise z + class embedding c. The discriminator also receives c. Every generated sample is explicitly tied to its class — no post-hoc label assignment needed.',
    color: '#0F766E',
  },
  {
    id: 'improvement',
    label: '🎯 72.0% Mean Accuracy',
    status: 'success',
    detail: 'The cGAN Hybrid achieved 72.0% mean accuracy across all 11 tasks — 17.5 percentage points above the paper target of 54.5%. Class conditioning eliminated ambiguity and dramatically improved continual learning retention.',
    color: '#0F766E',
  },
];

export default function RootCauseInvestigation() {
  const [activeStep, setActiveStep] = useState<string>('ambiguity');

  const active = JOURNEY_STEPS.find(s => s.id === activeStep)!;

  return (
    <section id="root-cause" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container-main">
        <SectionHeader
          eyebrow="Root Cause Analysis"
          title="The Research Journey"
          subtitle="How we went from a broken reproduction to a +17.5pp breakthrough. Click any step to see what we found."
        />

        {/* Step chain */}
        <div style={{ overflowX: 'auto', paddingBottom: '12px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', minWidth: '860px', gap: '0' }}>
            {JOURNEY_STEPS.map((step, i) => (
              <div key={step.id} style={{ display: 'flex', alignItems: 'center', flex: i < JOURNEY_STEPS.length - 1 ? '1' : '0' }}>
                <button
                  onClick={() => setActiveStep(step.id)}
                  title={step.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    minWidth: '72px',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: activeStep === step.id ? step.color : '#fff',
                      border: `2px solid ${step.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease',
                      boxShadow: activeStep === step.id ? `0 0 0 3px ${step.color}30` : 'none',
                    }}
                  >
                    {step.status === 'problem' && (
                      <AlertTriangle size={13} color={activeStep === step.id ? '#fff' : step.color} />
                    )}
                    {step.status === 'key' && (
                      <span style={{ fontSize: '12px', color: activeStep === step.id ? '#fff' : step.color }}>!</span>
                    )}
                    {(step.status === 'done' || step.status === 'success') && (
                      <CheckCircle2 size={13} color={activeStep === step.id ? '#fff' : step.color} />
                    )}
                    {(step.status === 'analysis' || step.status === 'found' || step.status === 'finding') && (
                      <ArrowRight size={13} color={activeStep === step.id ? '#fff' : step.color} />
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: activeStep === step.id ? 700 : 500,
                      color: activeStep === step.id ? step.color : 'var(--text-tertiary)',
                      textAlign: 'center',
                      lineHeight: 1.3,
                      maxWidth: '70px',
                      wordBreak: 'break-word',
                    }}
                  >
                    {step.label.replace('⚡ ', '').replace('🎯 ', '')}
                  </div>
                </button>
                {i < JOURNEY_STEPS.length - 1 && (
                  <div
                    style={{
                      flex: 1,
                      height: '2px',
                      background: 'var(--border)',
                      margin: '0',
                      marginBottom: '28px',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              background: '#fff',
              border: `1px solid ${active.color}40`,
              borderLeft: `4px solid ${active.color}`,
              borderRadius: '10px',
              padding: '28px 32px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: active.color, marginBottom: '10px' }}>
                  {active.status === 'key' ? '⚡ Key Finding' :
                   active.status === 'success' ? '🎯 Result' :
                   active.status === 'problem' ? 'Problem Encountered' :
                   active.status === 'found' ? 'Bug Found' :
                   active.status === 'analysis' ? 'Analysis' :
                   active.status === 'finding' ? 'Finding' : 'Step'}
                </div>
                <h3 style={{ margin: '0 0 14px', fontSize: '17px', color: 'var(--text-primary)' }}>
                  {active.label}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {active.detail}
                </p>
              </div>
              <div
                style={{
                  background: active.color + '12',
                  border: `1px solid ${active.color}30`,
                  borderRadius: '8px',
                  padding: '14px 18px',
                  textAlign: 'center',
                  minWidth: '120px',
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: active.color, marginBottom: '4px' }}>
                  Step
                </div>
                <div style={{ fontSize: '28px', fontWeight: 800, color: active.color, letterSpacing: '-0.04em', lineHeight: 1 }}>
                  {String(JOURNEY_STEPS.findIndex(s => s.id === activeStep) + 1).padStart(2, '0')}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '4px' }}>of {JOURNEY_STEPS.length}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Key insight callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: '24px',
            padding: '20px 24px',
            background: 'var(--orange-light)',
            border: '1px solid var(--orange-border)',
            borderRadius: '10px',
            display: 'flex',
            gap: '14px',
            alignItems: 'flex-start',
          }}
        >
          <AlertTriangle size={18} style={{ color: 'var(--orange)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--orange)', marginBottom: '4px' }}>
              Primary Finding
            </div>
            <div style={{ fontSize: '13.5px', color: '#9A3E0D', lineHeight: 1.6 }}>
              The bottleneck in GAN-based continual learning was not generation quality — it was{' '}
              <strong>class ambiguity</strong>. Unconditional GANs produce unlabeled samples. At scale (100 classes),
              post-hoc label assignment via centroid proximity fails catastrophically. Conditional GANs solve this
              by design: every sample is labeled at generation time.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import timelineData from '@/data/timeline.json';
import type { TimelineData, TimelinePhase } from '@/types';

const data = timelineData as TimelineData;

export default function SDLCTimeline() {
  const [expanded, setExpanded] = useState<string>('root_cause');

  return (
    <section id="timeline" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Project Timeline"
          title="SDLC — Development Journey"
          subtitle="An 8-phase development process from initial planning through final evaluation. Click any phase to see deliverables and findings."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '0', alignItems: 'start' }} className="timeline-grid">
          {/* Left: Phase selector */}
          <div style={{ position: 'sticky', top: '76px', paddingRight: '24px', borderRight: '1px solid var(--border)' }}>
            {data.phases.map((phase, i) => (
              <button
                key={phase.id}
                onClick={() => setExpanded(phase.id)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: expanded === phase.id ? phase.color + '10' : 'transparent',
                  border: 'none',
                  borderLeft: `3px solid ${expanded === phase.id ? phase.color : 'transparent'}`,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  borderRadius: '0 6px 6px 0',
                  marginBottom: '2px',
                }}
              >
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: expanded === phase.id ? phase.color : 'var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'background 0.15s ease',
                  }}
                >
                  {phase.status === 'complete' ? (
                    <CheckCircle2 size={12} color="#fff" />
                  ) : (
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fff' }} />
                  )}
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: expanded === phase.id ? phase.color : 'var(--text-primary)' }}>
                    {phase.label}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{phase.dateRange}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detail panel */}
          <div style={{ paddingLeft: '32px' }}>
            <AnimatePresence mode="wait">
              {data.phases.map(phase =>
                expanded === phase.id ? (
                  <motion.div
                    key={phase.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Phase header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '9px',
                          background: phase.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          fontWeight: 800,
                          color: '#fff',
                        }}
                      >
                        {phase.phase}
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: '18px' }}>{phase.label}</h3>
                        <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{phase.dateRange}</div>
                      </div>
                      <span className={`badge ${phase.status === 'complete' ? 'badge-teal' : 'badge-blue'}`} style={{ marginLeft: 'auto' }}>
                        {phase.status === 'complete' ? '✓ Complete' : 'In Progress'}
                      </span>
                    </div>

                    {/* Deliverables */}
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: phase.color, marginBottom: '12px' }}>
                        Deliverables
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {phase.deliverables.map((del, i) => (
                          <motion.div
                            key={del}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '10px 14px',
                              background: '#fff',
                              border: '1px solid var(--border)',
                              borderRadius: '7px',
                            }}
                          >
                            <CheckCircle2 size={14} style={{ color: phase.color, flexShrink: 0 }} />
                            <span style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>{del}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Findings */}
                    {phase.findings && (
                      <div
                        style={{
                          padding: '16px 20px',
                          background: phase.color + '0E',
                          border: `1px solid ${phase.color}30`,
                          borderRadius: '8px',
                        }}
                      >
                        <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: phase.color, marginBottom: '6px' }}>
                          Key Finding
                        </div>
                        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                          {phase.findings}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile: Accordion fallback */}
        <div className="timeline-mobile" style={{ display: 'none' }}>
          {data.phases.map((phase) => (
            <div key={phase.id} style={{ marginBottom: '8px', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
              <button
                onClick={() => setExpanded(expanded === phase.id ? '' : phase.id)}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: expanded === phase.id ? phase.color + '10' : '#fff',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: phase.color }} />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{phase.phase}. {phase.label}</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{phase.dateRange}</span>
              </button>
              {expanded === phase.id && (
                <div style={{ padding: '14px 16px', background: '#fff', borderTop: '1px solid var(--border)' }}>
                  {phase.deliverables.map(d => (
                    <div key={d} style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px' }}>• {d}</div>
                  ))}
                  {phase.findings && (
                    <div style={{ marginTop: '10px', padding: '10px 12px', background: 'var(--bg-secondary)', borderRadius: '6px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: phase.color }}>Finding: </strong>{phase.findings}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-grid { display: none !important; }
          .timeline-mobile { display: block !important; }
        }
      `}</style>
    </section>
  );
}

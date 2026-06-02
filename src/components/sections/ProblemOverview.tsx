'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';

const WITHOUT_REPLAY = [
  { task: 'T1', accuracy: 91 },
  { task: 'T2', accuracy: 62 },
  { task: 'T3', accuracy: 41 },
  { task: 'T4', accuracy: 28 },
  { task: 'T5', accuracy: 19 },
  { task: 'T6', accuracy: 14 },
  { task: 'T7', accuracy: 11 },
  { task: 'T8', accuracy: 9 },
  { task: 'T9', accuracy: 8 },
  { task: 'T10', accuracy: 7 },
  { task: 'T11', accuracy: 7 },
];

const WITH_REPLAY = [
  { task: 'T1', accuracy: 92 },
  { task: 'T2', accuracy: 84 },
  { task: 'T3', accuracy: 79 },
  { task: 'T4', accuracy: 74 },
  { task: 'T5', accuracy: 71 },
  { task: 'T6', accuracy: 70 },
  { task: 'T7', accuracy: 68 },
  { task: 'T8', accuracy: 67 },
  { task: 'T9', accuracy: 66 },
  { task: 'T10', accuracy: 64 },
  { task: 'T11', accuracy: 63 },
];

export default function ProblemOverview() {
  const [mode, setMode] = useState<'without' | 'with'>('without');
  const data = mode === 'without' ? WITHOUT_REPLAY : WITH_REPLAY;

  return (
    <section id="problem" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Problem Statement"
          title="Catastrophic Forgetting in Malware Classification"
          subtitle="Malware evolves continuously. When classifiers learn new malware families, they forget previously learned ones — a phenomenon called catastrophic forgetting. Replay-based methods generate synthetic samples of old classes to counteract this."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'start',
          }}
          className="problem-grid"
        >
          {/* Left: Explanation */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                {
                  step: '01',
                  title: 'New malware families emerge',
                  desc: 'Threat actors continuously develop new malware variants. A classifier must learn these new families without losing access to a retraining corpus.',
                  color: 'var(--blue)',
                },
                {
                  step: '02',
                  title: 'Sequential learning degrades old knowledge',
                  desc: 'Training on new classes overwrites the model weights that encoded old class boundaries — catastrophic forgetting.',
                  color: 'var(--orange)',
                },
                {
                  step: '03',
                  title: 'Generative replay mitigates forgetting',
                  desc: 'A GAN generates synthetic samples of old classes. These are replayed during new task training, preserving prior knowledge without storing real data.',
                  color: 'var(--teal)',
                },
                {
                  step: '04',
                  title: 'Class ambiguity remains in unconditional replay',
                  desc: 'Without class conditioning, generated samples may belong to any class. Assigning incorrect labels actively harms classification — our key finding.',
                  color: 'var(--orange)',
                  highlight: true,
                },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.35 }}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    padding: item.highlight ? '16px' : '0',
                    background: item.highlight ? 'var(--orange-light)' : 'transparent',
                    border: item.highlight ? '1px solid var(--orange-border)' : 'none',
                    borderRadius: item.highlight ? '8px' : '0',
                  }}
                >
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      background: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    {item.step}
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Chart */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="chart-container">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Accuracy Across Tasks
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {mode === 'without' ? 'Without generative replay' : 'With generative replay (cGAN)'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {(['without', 'with'] as const).map(m => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      style={{
                        fontSize: '12px',
                        fontWeight: 500,
                        padding: '5px 12px',
                        borderRadius: '6px',
                        border: '1px solid',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        borderColor: mode === m ? 'var(--blue)' : 'var(--border)',
                        background: mode === m ? 'var(--blue-light)' : 'transparent',
                        color: mode === m ? 'var(--blue)' : 'var(--text-secondary)',
                      }}
                    >
                      {m === 'without' ? 'No Replay' : 'With Replay'}
                    </button>
                  ))}
                </div>
              </div>

              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={data} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="task"
                    tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                    tickFormatter={v => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#fff',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                    formatter={(val) => [`${val}%`, 'Accuracy']}
                  />
                  <ReferenceLine
                    y={54.5}
                    stroke="var(--orange)"
                    strokeDasharray="4 3"
                    label={{ value: 'Paper target 54.5%', position: 'right', fontSize: 10, fill: 'var(--orange)' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke={mode === 'without' ? 'var(--orange)' : 'var(--teal)'}
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: mode === 'without' ? 'var(--orange)' : 'var(--teal)' }}
                    activeDot={{ r: 5 }}
                    isAnimationActive={true}
                    animationDuration={600}
                  />
                </LineChart>
              </ResponsiveContainer>

              <div
                style={{
                  marginTop: '12px',
                  padding: '10px 14px',
                  background: mode === 'without' ? 'var(--orange-light)' : 'var(--teal-light)',
                  border: `1px solid ${mode === 'without' ? 'var(--orange-border)' : 'var(--teal-border)'}`,
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: mode === 'without' ? 'var(--orange)' : 'var(--teal)',
                  fontWeight: 500,
                }}
              >
                {mode === 'without'
                  ? '⚠ Accuracy collapses from 91% → 7% across 11 tasks. Catastrophic forgetting in action.'
                  : '✓ cGAN replay stabilizes accuracy from 92% → 63% — a 28.6% forgetting rate vs 84.3% without replay.'}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .problem-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

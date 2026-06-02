'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';

type Strategy = 'none' | 'paper_gan' | 'cgan';

const STRATEGIES: Record<Strategy, { label: string; color: string; description: string }> = {
  none: { label: 'No Replay', color: '#9CA3AF', description: 'No generative replay. Classifier forgets previous classes when learning new ones.' },
  paper_gan: { label: 'Paper GAN', color: '#EA580C', description: 'Unconditional GAN replay with L1_C_Mean filtering. Reduces but does not eliminate forgetting.' },
  cgan: { label: 'cGAN Hybrid', color: '#0F766E', description: 'Conditional GAN replay. Class-conditioned generation eliminates ambiguity.' },
};

function simulateAccuracies(taskNum: number, classCount: number, strategy: Strategy): number[] {
  const results: number[] = [];
  for (let t = 1; t <= taskNum; t++) {
    const base = 100 * (classCount / 100) * (10 / classCount);
    let acc: number;
    if (strategy === 'none') {
      acc = base * Math.pow(0.5, taskNum - t) * (0.85 + Math.random() * 0.15);
    } else if (strategy === 'paper_gan') {
      const decay = 0.85 + (0.05 * t) / taskNum;
      acc = 45 + decay * 30 * (t / taskNum) + Math.random() * 5;
    } else {
      const decay = 0.92 + (0.02 * t) / taskNum;
      acc = 63 + decay * 20 * (t / taskNum) + Math.random() * 4;
    }
    results.push(Math.min(95, Math.max(3, acc)));
  }
  return results;
}

export default function DemoSimulator() {
  const [taskNum, setTaskNum] = useState(6);
  const [strategy, setStrategy] = useState<Strategy>('cgan');
  const [classCount, setClassCount] = useState(60);
  const [results, setResults] = useState<{ class: string; accuracy: number }[] | null>(null);
  const [running, setRunning] = useState(false);

  const handleRun = useCallback(() => {
    setRunning(true);
    setResults(null);
    setTimeout(() => {
      const accs = simulateAccuracies(taskNum, classCount, strategy);
      const chartData = accs.map((acc, i) => ({
        class: `T${i + 1}`,
        accuracy: Math.round(acc * 10) / 10,
      }));
      setResults(chartData);
      setRunning(false);
    }, 800);
  }, [taskNum, strategy, classCount]);

  const cfg = STRATEGIES[strategy];
  const meanAcc = results ? Math.round((results.reduce((s, r) => s + r.accuracy, 0) / results.length) * 10) / 10 : null;

  return (
    <section id="demo" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container-main">
        <SectionHeader
          eyebrow="Interactive Demo"
          title="Continual Learning Simulator"
          subtitle="Explore how different replay strategies affect accuracy across tasks. Configure the simulation and observe forgetting behavior. No real model inference — educational visualization only."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', alignItems: 'start' }} className="demo-grid">
          {/* Controls */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '20px' }}>
              Configuration
            </div>

            {/* Strategy */}
            <ControlGroup label="Replay Strategy">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {(Object.keys(STRATEGIES) as Strategy[]).map(s => (
                  <button
                    key={s}
                    onClick={() => setStrategy(s)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '7px',
                      border: `1px solid ${strategy === s ? STRATEGIES[s].color : 'var(--border)'}`,
                      background: strategy === s ? STRATEGIES[s].color + '12' : '#fff',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: STRATEGIES[s].color, flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', fontWeight: strategy === s ? 600 : 400, color: strategy === s ? STRATEGIES[s].color : 'var(--text-primary)' }}>
                      {STRATEGIES[s].label}
                    </span>
                  </button>
                ))}
              </div>
              <p style={{ margin: '10px 0 0', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {cfg.description}
              </p>
            </ControlGroup>

            <hr className="divider" style={{ margin: '16px 0' }} />

            {/* Task number */}
            <ControlGroup label={`Number of Tasks: ${taskNum}`}>
              <input
                type="range" min={2} max={11} value={taskNum}
                onChange={e => setTaskNum(+e.target.value)}
                style={{ width: '100%', accentColor: cfg.color }}
                id="task-slider"
                aria-label="Number of tasks"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                <span>2</span><span>11</span>
              </div>
            </ControlGroup>

            <hr className="divider" style={{ margin: '16px 0' }} />

            {/* Class count */}
            <ControlGroup label={`Classes per Task: ${Math.round(classCount / taskNum)}`}>
              <input
                type="range" min={20} max={100} step={10} value={classCount}
                onChange={e => setClassCount(+e.target.value)}
                style={{ width: '100%', accentColor: cfg.color }}
                id="class-slider"
                aria-label="Number of classes"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                <span>20 total</span><span>100 total</span>
              </div>
            </ControlGroup>

            <hr className="divider" style={{ margin: '16px 0' }} />

            <button
              id="run-simulation-btn"
              onClick={handleRun}
              disabled={running}
              style={{
                width: '100%',
                padding: '12px',
                background: running ? 'var(--border)' : cfg.color,
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: running ? 'not-allowed' : 'pointer',
                transition: 'all 0.15s ease',
                letterSpacing: '-0.01em',
              }}
            >
              {running ? 'Simulating…' : '▶ Run Simulation'}
            </button>
          </div>

          {/* Output */}
          <div>
            <AnimatePresence mode="wait">
              {!results && !running && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="chart-container"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '340px',
                    color: 'var(--text-tertiary)',
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '12px' }}>▶</div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>Configure and click Run Simulation</div>
                  <div style={{ fontSize: '13px', marginTop: '4px' }}>Results will appear here</div>
                </motion.div>
              )}

              {running && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="chart-container"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '340px',
                    color: 'var(--text-secondary)',
                    gap: '12px',
                  }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    style={{
                      width: '28px',
                      height: '28px',
                      border: `3px solid ${cfg.color}30`,
                      borderTop: `3px solid ${cfg.color}`,
                      borderRadius: '50%',
                    }}
                  />
                  <div style={{ fontSize: '13px' }}>Simulating {taskNum} tasks with {strategy === 'none' ? 'no' : strategy === 'paper_gan' ? 'unconditional' : 'conditional'} replay…</div>
                </motion.div>
              )}

              {results && !running && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Summary row */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
                    {[
                      { label: 'Mean Accuracy', value: `${meanAcc}%`, color: cfg.color },
                      { label: 'Tasks', value: `${taskNum}`, color: 'var(--text-primary)' },
                      { label: 'Strategy', value: cfg.label, color: cfg.color },
                    ].map(s => (
                      <div key={s.label} className="card" style={{ padding: '14px', textAlign: 'center' }}>
                        <div style={{ fontSize: '22px', fontWeight: 800, color: s.color, letterSpacing: '-0.04em' }}>{s.value}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginTop: '2px' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="chart-container">
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Simulated Accuracy per Task
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                      {cfg.description}
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                      <BarChart data={results} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="class" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                        <Tooltip contentStyle={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Accuracy']} />
                        {meanAcc && <ReferenceLine y={meanAcc} stroke={cfg.color} strokeDasharray="4 3" label={{ value: `Mean ${meanAcc}%`, position: 'right', fontSize: 10, fill: cfg.color }} />}
                        <Bar dataKey="accuracy" radius={[4, 4, 0, 0]} fill={cfg.color} isAnimationActive animationDuration={600} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .demo-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function ControlGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '4px' }}>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '10px' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Legend, Cell,
} from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import MetricCard from '@/components/ui/MetricCard';
import resultsData from '@/data/results.json';
import type { ResultsData } from '@/types';

const data = resultsData as ResultsData;

const methodBarData = data.methods.map(m => ({
  name: m.shortLabel,
  accuracy: m.meanAccuracy,
  color: m.color,
}));

const taskLineData = Array.from({ length: data.tasks }, (_, i) => {
  const obj: Record<string, number | string> = { task: `T${i + 1}` };
  data.methods.forEach(m => { obj[m.shortLabel] = m.taskAccuracies[i]; });
  return obj;
});

const CUSTOM_TOOLTIP_STYLE = {
  background: '#fff',
  border: '1px solid var(--border)',
  borderRadius: '6px',
  fontSize: '12px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
};

export default function ResultsDashboard() {
  const best = data.methods.find(m => m.id === 'cgan_hybrid')!;
  const paperMethod = data.methods.find(m => m.id === 'paper_gan')!;

  return (
    <section id="results" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container-main">
        <SectionHeader
          eyebrow="Experimental Results"
          title="Results Dashboard"
          subtitle="All experiments evaluated on 100 malware classes across 11 sequential tasks. Mean accuracy computed over all tasks and all seen classes."
        />

        {/* KPI row */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '32px' }}
          className="results-kpi-grid"
        >
          <MetricCard value="72.0%" label="Best Mean Accuracy" sub="cGAN Hybrid" color="var(--teal)" delay={0} />
          <MetricCard value="+17.5pp" label="Above Paper Target" sub="54.5% → 72.0%" color="var(--orange)" delay={0.05} />
          <MetricCard value="28.6%" label="Forgetting Rate" sub="cGAN — lowest of all" color="var(--blue)" delay={0.1} />
          <MetricCard value="2.4×" label="Over No-Replay" sub="12.4% → 72.0%" color="var(--text-primary)" delay={0.15} />
        </div>

        {/* Charts row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }} className="charts-row">
          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="chart-container"
          >
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>Mean Accuracy by Method</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>Average across all 11 continual learning tasks</div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={methodBarData} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} formatter={(v) => [`${v}%`, 'Mean Accuracy']} />
                <ReferenceLine y={data.paperTarget} stroke="var(--orange)" strokeDasharray="5 3"
                  label={{ value: `Target ${data.paperTarget}%`, position: 'right', fontSize: 10, fill: 'var(--orange)' }} />
                <Bar dataKey="accuracy" radius={[4, 4, 0, 0]} isAnimationActive animationDuration={800}>
                  {methodBarData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} opacity={entry.name === 'cGAN' ? 1 : 0.75} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Line chart */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="chart-container"
          >
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>Task-wise Accuracy Progression</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>Accuracy on all seen classes after each new task</div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={taskLineData} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="task" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} formatter={(v, name) => [`${v}%`, name]} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <ReferenceLine y={data.paperTarget} stroke="var(--orange)" strokeDasharray="5 3" />
                {data.methods.map(m => (
                  <Line
                    key={m.id}
                    type="monotone"
                    dataKey={m.shortLabel}
                    stroke={m.color}
                    strokeWidth={m.id === 'cgan_hybrid' ? 2.5 : 1.5}
                    dot={m.id === 'cgan_hybrid' ? { r: 3, fill: m.color } : false}
                    opacity={m.id === 'cgan_hybrid' ? 1 : 0.6}
                    isAnimationActive
                    animationDuration={800}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Method descriptions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }} className="method-cards-grid">
          {data.methods.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              style={{
                background: '#fff',
                border: `1px solid ${m.id === 'cgan_hybrid' ? 'var(--teal-border)' : 'var(--border)'}`,
                borderTop: `3px solid ${m.color}`,
                borderRadius: '8px',
                padding: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: m.color, flexShrink: 0 }} />
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>{m.label}</div>
              </div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: m.color, letterSpacing: '-0.04em', marginBottom: '4px' }}>
                {m.meanAccuracy}%
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {m.description}
              </div>
              <div style={{ marginTop: '10px', fontSize: '11px', color: 'var(--text-tertiary)' }}>
                Forgetting: <strong style={{ color: 'var(--text-primary)' }}>{m.forgettingRate}%</strong>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .results-kpi-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .charts-row { grid-template-columns: 1fr !important; }
          .method-cards-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .results-kpi-grid { grid-template-columns: 1fr !important; }
          .method-cards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

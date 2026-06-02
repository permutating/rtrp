'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import MetricCard from '@/components/ui/MetricCard';

export default function ExecutiveSummary() {
  return (
    <section
      id="summary"
      style={{
        paddingTop: '100px',
        paddingBottom: '80px',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container-main">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--blue)',
            marginBottom: '20px',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--blue)',
              display: 'inline-block',
            }}
          />
          Research Project · AAAI 2025 Extension
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 420px',
            gap: '64px',
            alignItems: 'start',
          }}
          className="summary-grid"
        >
          {/* Left: Title + Metrics */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              style={{ marginBottom: '16px', maxWidth: '680px' }}
            >
              Continual Malware Classification with GAN‑Based Generative Replay
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              style={{
                fontSize: '17px',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                maxWidth: '560px',
                marginBottom: '32px',
              }}
            >
              We extend the MalCL paper (AAAI 2025) by replacing unconditional GAN replay with a{' '}
              <strong style={{ color: 'var(--text-primary)' }}>conditional GAN</strong>, eliminating class ambiguity
              in generative replay and achieving <strong style={{ color: 'var(--teal)' }}>72.0% mean accuracy</strong>{' '}
              — 17.5 percentage points above the paper target.
            </motion.p>

            {/* KPI strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
                marginBottom: '32px',
              }}
              className="kpi-grid"
            >
              <MetricCard value="72.0%" label="Mean Accuracy" sub="cGAN Hybrid" color="var(--teal)" delay={0.15} />
              <MetricCard value="100" label="Malware Classes" sub="EMBER dataset" color="var(--text-primary)" delay={0.2} />
              <MetricCard value="11" label="CL Tasks" sub="Sequential" color="var(--blue)" delay={0.25} />
              <MetricCard value="+17.5pp" label="Above Paper Target" sub="54.5% → 72.0%" color="var(--orange)" delay={0.3} />
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
            >
              <a href="#architecture" className="btn-primary">
                Explore Architecture <ChevronRight size={15} />
              </a>
              <a href="#results" className="btn-secondary">
                View Results <ArrowDown size={15} />
              </a>
            </motion.div>
          </div>

          {/* Right: Mini architecture diagram */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <MiniArchitectureDiagram />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .summary-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .kpi-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function MiniArchitectureDiagram() {
  // Clean top-to-bottom pipeline: Inputs → Generator → Replay → Classifier
  // Discriminator shown as adversarial feedback
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        padding: '20px',
      }}
    >
      <div style={{
        fontSize: '10px', fontWeight: 700, letterSpacing: '0.07em',
        textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '14px',
      }}>
        cGAN Pipeline Overview
      </div>

      <svg viewBox="0 0 360 260" width="100%" style={{ display: 'block' }}>
        <defs>
          <marker id="mah" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#CBD5E1" />
          </marker>
          <marker id="mahB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#2563EB" />
          </marker>
          <marker id="mahO" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="#EA580C" />
          </marker>
        </defs>

        {/* Col 1: Inputs */}
        <rect x={10} y={30}  width={76} height={26} rx={5} fill="#9CA3AF" />
        <text x={48} y={47} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">Noise  z</text>
        <rect x={10} y={70}  width={76} height={26} rx={5} fill="#2563EB" />
        <text x={48} y={87} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">Class  c</text>

        {/* cGAN bracket */}
        <rect x={5} y={22} width={86} height={82} rx={5} fill="none" stroke="#2563EB" strokeWidth={1} strokeDasharray="4 3" />
        <text x={48} y={16} textAnchor="middle" fill="#2563EB" fontSize={8.5} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">cGAN</text>

        {/* Col 1 → Generator */}
        <line x1={86} y1={43} x2={112} y2={65} stroke="#9CA3AF" strokeWidth={1.4} markerEnd="url(#mah)" />
        <line x1={86} y1={83} x2={112} y2={75} stroke="#2563EB" strokeWidth={1.4} markerEnd="url(#mahB)" />

        {/* Col 2: Generator */}
        <rect x={112} y={52} width={100} height={32} rx={5} fill="#1A1A1A" />
        <text x={162} y={65} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">Generator G</text>
        <text x={162} y={77} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize={8} fontFamily="Helvetica Neue, sans-serif">Conditional</text>

        {/* Generator → Discriminator */}
        <line x1={212} y1={62} x2={248} y2={48} stroke="#EA580C" strokeWidth={1.4} markerEnd="url(#mahO)" />

        {/* Discriminator */}
        <rect x={248} y={30} width={102} height={32} rx={5} fill="#EA580C" />
        <text x={299} y={44} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">Discriminator</text>
        <text x={299} y={56} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize={8} fontFamily="Helvetica Neue, sans-serif">Adversarial</text>

        {/* Feedback D → G (adversarial gradient) */}
        <path d="M299,30 C299,10 162,10 162,52" fill="none" stroke="#EA580C" strokeWidth={1} strokeDasharray="3 3" markerEnd="url(#mahO)" />

        {/* Generator → Replay */}
        <line x1={162} y1={84} x2={162} y2={126} stroke="#7C3AED" strokeWidth={1.4} markerEnd="url(#mah)" />

        {/* Real Data row */}
        <rect x={10} y={130} width={100} height={28} rx={5} fill="#fff" stroke="#CBD5E1" strokeWidth={1.5} />
        <text x={60} y={148} textAnchor="middle" fill="#9CA3AF" fontSize={10} fontWeight={600} fontFamily="Helvetica Neue, sans-serif">Real Data</text>
        <line x1={110} y1={144} x2={126} y2={144} stroke="#9CA3AF" strokeWidth={1.4} markerEnd="url(#mah)" />

        {/* Replay Pipeline */}
        <rect x={112} y={126} width={100} height={32} rx={5} fill="#7C3AED" />
        <text x={162} y={140} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">Replay</text>
        <text x={162} y={152} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize={8} fontFamily="Helvetica Neue, sans-serif">Mixed batch</text>

        {/* Replay → Classifier */}
        <line x1={212} y1={142} x2={248} y2={142} stroke="#0F766E" strokeWidth={1.4} markerEnd="url(#mah)" />

        {/* Classifier */}
        <rect x={248} y={126} width={102} height={32} rx={5} fill="#0F766E" />
        <text x={299} y={140} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={700} fontFamily="Helvetica Neue, sans-serif">Classifier C</text>
        <text x={299} y={152} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize={8} fontFamily="Helvetica Neue, sans-serif">Dynamic head</text>

        {/* Legend */}
        {[
          { color: '#1A1A1A', label: 'Generator' },
          { color: '#EA580C', label: 'Discriminator' },
          { color: '#0F766E', label: 'Classifier' },
          { color: '#7C3AED', label: 'Replay' },
        ].map((item, i) => (
          <g key={item.label} transform={`translate(${10 + i * 86}, 196)`}>
            <rect x={0} y={0} width={9} height={9} rx={2} fill={item.color} />
            <text x={13} y={8} fill="#9CA3AF" fontSize={8.5} fontFamily="Helvetica Neue, sans-serif">{item.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

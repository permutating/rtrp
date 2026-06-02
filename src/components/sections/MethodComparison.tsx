'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import comparisonData from '@/data/comparison.json';
import type { ComparisonRow } from '@/types';

const rows = comparisonData.rows as ComparisonRow[];

// ── Shared SVG primitives ─────────────────────────────────────────────────────

function Box({
  x, y, w = 100, h = 32, label, sublabel, fill, stroke, textColor = '#fff',
}: {
  x: number; y: number; w?: number; h?: number; label: string; sublabel?: string;
  fill: string; stroke?: string; textColor?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5}
        fill={fill} stroke={stroke || fill} strokeWidth={stroke ? 1.5 : 0} />
      <text
        x={x + w / 2} y={sublabel ? y + h / 2 - 4 : y + h / 2 + 1}
        textAnchor="middle" dominantBaseline="middle"
        fill={textColor} fontSize={10} fontWeight={700}
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
      >{label}</text>
      {sublabel && (
        <text x={x + w / 2} y={y + h / 2 + 9}
          textAnchor="middle" dominantBaseline="middle"
          fill={textColor === '#fff' ? 'rgba(255,255,255,0.65)' : '#9CA3AF'} fontSize={8.5}
          fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        >{sublabel}</text>
      )}
    </g>
  );
}

function HArrow({ x1, y1, x2, y2, color = '#CBD5E1', label }: {
  x1: number; y1: number; x2: number; y2: number; color?: string; label?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <defs>
        <marker id={`ah-${color.replace('#', '')}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0 0, 6 3, 0 6" fill={color} />
        </marker>
      </defs>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5}
        markerEnd={`url(#ah-${color.replace('#', '')})`} />
      {label && (
        <>
          <rect x={mx - 26} y={my - 8} width={52} height={14} rx={3} fill="#fff" stroke={color} strokeWidth={0.8} />
          <text x={mx} y={my + 1} textAnchor="middle" dominantBaseline="middle"
            fill={color} fontSize={8} fontWeight={600}
            fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif">{label}</text>
        </>
      )}
    </g>
  );
}

// ── Paper Method Diagram ──────────────────────────────────────────────────────
// Layout: [Noise z] → [Gen G] → [Synthetic x̃] → [L1_C_Mean Filter] → [Classifier C]
//                                                         ↑
//                     [Real Data] ─────────────────────────────────────────────↑

function PaperDiagram() {
  return (
    <svg viewBox="0 0 420 180" width="100%" style={{ display: 'block' }}>
      {/* Row 1: main pipeline */}
      <Box x={10}  y={30} w={68}  h={30} label="Noise z" fill="#9CA3AF" />
      <HArrow x1={78} y1={45} x2={100} y2={45} color="#9CA3AF" />
      <Box x={100} y={30} w={88}  h={30} label="Generator G" sublabel="Unconditional" fill="#EA580C" />
      <HArrow x1={188} y1={45} x2={208} y2={45} color="#EA580C" label="x̃" />
      <Box x={208} y={30} w={96}  h={30} label="L1_C_Mean" sublabel="Filter" fill="#EA580C" />
      <HArrow x1={304} y1={45} x2={326} y2={45} color="#EA580C" label="labeled x̃" />
      <Box x={326} y={30} w={84}  h={30} label="Classifier C" fill="#1A1A1A" />

      {/* Row 2: Real data */}
      <Box x={208} y={110} w={96} h={30} label="Real Data" sublabel="Task T" fill="#fff" stroke="#9CA3AF" textColor="#5A6472" />

      {/* Real data → Classifier */}
      <HArrow x1={304} y1={125} x2={368} y2={125} color="#9CA3AF" />
      <line x1={368} y1={125} x2={368} y2={60} stroke="#9CA3AF" strokeWidth={1.5}
        markerEnd="url(#ah-9CA3AF)" />

      {/* Problem annotation */}
      <rect x={196} y={68} width={120} height={22} rx={4} fill="#FFF7ED" stroke="#EA580C" strokeWidth={0.8} />
      <text x={256} y={82} textAnchor="middle" fill="#EA580C" fontSize={9} fontWeight={600}
        fontFamily="Helvetica Neue, sans-serif">⚠ Class ambiguity at 100 classes</text>

      {/* Legend label */}
      <text x={210} y={165} textAnchor="middle" fill="#9CA3AF" fontSize={9}
        fontFamily="Helvetica Neue, sans-serif">Post-hoc label assignment via centroid distance</text>
    </svg>
  );
}

// ── cGAN Method Diagram ───────────────────────────────────────────────────────
// Layout: [Noise z ] \
//                     → [cGen G] → [Labeled (x̃, c)] → [Classifier C]
// [Class  c] /
//                           ↕ adversarial
//                     [Discriminator D]
// [Real Data] ──────────────────────────────────────────────────────↑

function CGANDiagram() {
  return (
    <svg viewBox="0 0 420 200" width="100%" style={{ display: 'block' }}>
      {/* Inputs */}
      <Box x={10}  y={22} w={72} h={28} label="Noise z" fill="#9CA3AF" />
      <Box x={10}  y={62} w={72} h={28} label="Class c" sublabel="one-hot" fill="#2563EB" />

      {/* cGAN bracket */}
      <rect x={6} y={14} width={80} height={84} rx={5} fill="none"
        stroke="#2563EB" strokeWidth={1.2} strokeDasharray="4 3" />
      <text x={46} y={9} textAnchor="middle" fill="#2563EB" fontSize={8.5} fontWeight={700}
        fontFamily="Helvetica Neue, sans-serif">cGAN Input</text>

      {/* Inputs → Generator */}
      <HArrow x1={82}  y1={36}  x2={108} y2={52} color="#9CA3AF" />
      <HArrow x1={82}  y1={76}  x2={108} y2={64} color="#2563EB" />

      {/* Generator */}
      <Box x={108} y={40} w={96} h={32} label="Generator G" sublabel="Conditional" fill="#0F766E" />

      {/* Generator → Labeled samples */}
      <HArrow x1={204} y1={56} x2={228} y2={56} color="#0F766E" label="(x̃, c)" />
      <Box x={228} y={40} w={84} h={32} label="Labeled" sublabel="No filter needed" fill="#0F766E" />

      {/* Labeled → Classifier */}
      <HArrow x1={312} y1={56} x2={330} y2={56} color="#0F766E" />
      <Box x={330} y={40} w={80} h={32} label="Classifier C" fill="#1A1A1A" />

      {/* Discriminator */}
      <Box x={108} y={128} w={96} h={32} label="Discriminator D" sublabel="Conditional" fill="#EA580C" />

      {/* Generator ↔ Discriminator */}
      <line x1={156} y1={72} x2={156} y2={128} stroke="#EA580C" strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={165} y={106} fill="#EA580C" fontSize={8.5} fontWeight={600}
        fontFamily="Helvetica Neue, sans-serif">adversarial</text>

      {/* Real data row */}
      <Box x={228} y={128} w={84} h={32} label="Real Data" sublabel="Task T" fill="#fff" stroke="#9CA3AF" textColor="#5A6472" />
      <HArrow x1={312} y1={144} x2={370} y2={144} color="#9CA3AF" />
      <line x1={370} y1={144} x2={370} y2={72} stroke="#9CA3AF" strokeWidth={1.5}
        markerEnd="url(#ah-9CA3AF)" />

      {/* Win annotation */}
      <rect x={222} y={80} width={100} height={22} rx={4} fill="#F0FDFA" stroke="#0F766E" strokeWidth={0.8} />
      <text x={272} y={94} textAnchor="middle" fill="#0F766E" fontSize={9} fontWeight={600}
        fontFamily="Helvetica Neue, sans-serif">✓ No class ambiguity</text>

      {/* Legend label */}
      <text x={210} y={183} textAnchor="middle" fill="#9CA3AF" fontSize={9}
        fontFamily="Helvetica Neue, sans-serif">Class label attached at generation — filtering eliminated</text>
    </svg>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function MethodComparison() {
  return (
    <section id="comparison" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Method Comparison"
          title="Paper vs. Our Contribution"
          subtitle="The unconditional GAN generates unlabeled samples — labels are assigned post-hoc and are unreliable at 100 classes. Our conditional GAN attaches a class label at generation time."
        />

        {/* Architecture diagrams */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '36px' }}
          className="method-diagram-grid"
        >
          {/* Paper */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}
          >
            <div style={{
              padding: '14px 18px', borderBottom: '1px solid var(--border)',
              background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>Paper Method</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '1px' }}>
                  Unconditional GAN + L1_C_Mean Filtering
                </div>
              </div>
              <span className="badge badge-orange">41.2% acc.</span>
            </div>
            <div style={{ padding: '20px' }}>
              <PaperDiagram />
            </div>
          </motion.div>

          {/* Ours */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            style={{
              background: '#fff',
              border: '1px solid var(--teal-border)',
              borderRadius: '10px',
              overflow: 'hidden',
            }}
          >
            <div style={{
              padding: '14px 18px', borderBottom: '1px solid var(--teal-border)',
              background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--teal)' }}>Our Method — cGAN Hybrid</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '1px' }}>
                  Conditional GAN — no filtering required
                </div>
              </div>
              <span className="badge badge-teal">72.0% acc.</span>
            </div>
            <div style={{ padding: '20px' }}>
              <CGANDiagram />
            </div>
          </motion.div>
        </div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ overflowX: 'auto' }}
        >
          <table className="table-clean" style={{ minWidth: '640px' }}>
            <thead>
              <tr>
                <th style={{ width: '200px' }}>Attribute</th>
                <th>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--orange)', flexShrink: 0 }} />
                    Paper  (AAAI 2025)
                  </div>
                </th>
                <th>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--teal)', flexShrink: 0 }} />
                    Our Method  (cGAN)
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <motion.tr
                  key={row.attribute}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.035 }}
                >
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '13px' }}>
                    {row.attribute}
                  </td>
                  <td style={{
                    fontSize: '13px',
                    background: row.advantage === 'paper' ? 'var(--orange-light)' : 'transparent',
                    color: row.advantage === 'paper' ? 'var(--orange)' : 'var(--text-secondary)',
                    fontWeight: row.advantage === 'paper' ? 600 : 400,
                  }}>
                    {row.paper}
                  </td>
                  <td style={{
                    fontSize: '13px',
                    background: row.advantage === 'ours' ? 'var(--teal-light)' : 'transparent',
                    color: row.advantage === 'ours' ? 'var(--teal)' : 'var(--text-secondary)',
                    fontWeight: row.advantage === 'ours' ? 600 : 400,
                  }}>
                    {row.ours}
                    {row.advantage === 'ours' && (
                      <span style={{ marginLeft: '5px', fontSize: '11px', opacity: 0.75 }}>✓</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: '10px', fontSize: '11.5px', color: 'var(--text-tertiary)' }}>
            ✓ Highlighted cells indicate the better-performing method on each dimension.
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .method-diagram-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

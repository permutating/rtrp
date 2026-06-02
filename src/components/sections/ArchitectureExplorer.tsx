'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, Tag, RefreshCw } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import architectureData from '@/data/architecture.json';
import type { ArchitectureComponent } from '@/types';

const ICON_MAP: Record<string, React.FC<{ size?: number; color?: string }>> = {
  Cpu,
  ShieldCheck,
  Tag,
  RefreshCw,
};

// ── Colour palette ────────────────────────────────────────────────────────────
const C = {
  generator:    { fill: '#1A1A1A', text: '#fff', light: '#F3F4F6', border: '#1A1A1A' },
  discriminator:{ fill: '#EA580C', text: '#fff', light: '#FFF7ED', border: '#EA580C' },
  classifier:   { fill: '#0F766E', text: '#fff', light: '#F0FDFA', border: '#0F766E' },
  replay:       { fill: '#7C3AED', text: '#fff', light: '#F5F3FF', border: '#7C3AED' },
  input:        { fill: '#9CA3AF', text: '#fff', light: '#F9FAFB', border: '#9CA3AF' },
  label:        { fill: '#2563EB', text: '#fff', light: '#EFF6FF', border: '#2563EB' },
};

// ── Reusable node ─────────────────────────────────────────────────────────────
function Node({
  x, y, w = 120, h = 36, label, sublabel, scheme, active = false,
}: {
  x: number; y: number; w?: number; h?: number; label: string; sublabel?: string;
  scheme: keyof typeof C; active?: boolean;
}) {
  const s = C[scheme];
  return (
    <g>
      <rect
        x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6}
        fill={active ? s.fill : '#fff'}
        stroke={s.fill}
        strokeWidth={active ? 0 : 1.5}
      />
      <text
        x={x} y={sublabel ? y - 4 : y + 5}
        textAnchor="middle" dominantBaseline="middle"
        fill={active ? s.text : s.fill}
        fontSize={11} fontWeight={700}
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={x} y={y + 10}
          textAnchor="middle" dominantBaseline="middle"
          fill={active ? 'rgba(255,255,255,0.65)' : '#9CA3AF'}
          fontSize={9} fontWeight={500}
          fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

// ── Arrow with optional label ─────────────────────────────────────────────────
function Arrow({
  x1, y1, x2, y2, label, bend = 0, color = '#CBD5E1',
}: {
  x1: number; y1: number; x2: number; y2: number; label?: string; bend?: number; color?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const path = bend !== 0
    ? `M${x1},${y1} C${x1},${y1 + bend} ${x2},${y2 - bend} ${x2},${y2}`
    : `M${x1},${y1} L${x2},${y2}`;
  return (
    <g>
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} markerEnd="url(#arrowhead)" />
      {label && (
        <>
          <rect x={mx - 30} y={my - 9} width={60} height={16} rx={3} fill="#fff" stroke={color} strokeWidth={0.8} opacity={0.92} />
          <text x={mx} y={my + 1} textAnchor="middle" dominantBaseline="middle"
            fill={color} fontSize={9} fontWeight={600}
            fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
          >{label}</text>
        </>
      )}
    </g>
  );
}

// ── Main cGAN Pipeline Diagram ────────────────────────────────────────────────
function CGANPipelineDiagram({ activeId }: { activeId: string }) {
  const isActive = (id: string) => activeId === id;

  return (
    <svg viewBox="0 0 560 300" width="100%" style={{ display: 'block' }}>
      <defs>
        <marker id="arrowhead" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill="#CBD5E1" />
        </marker>
        <marker id="arrowBlue" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill="#2563EB" />
        </marker>
        <marker id="arrowTeal" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill="#0F766E" />
        </marker>
      </defs>

      {/* ── Row 1: Inputs ── */}
      <Node x={80}  y={50} w={100} h={32} label="Noise  z" sublabel="N(0,1)" scheme="input" />
      <Node x={80}  y={100} w={100} h={32} label="Class  c" sublabel="one-hot" scheme="label" active={isActive('generator')} />

      {/* cGAN bracket */}
      <rect x={22} y={32} width={116} height={78} rx={5} fill="none"
        stroke="#2563EB" strokeWidth={1.2} strokeDasharray="5 3" />
      <text x={80} y={26} textAnchor="middle" fill="#2563EB" fontSize={9} fontWeight={700}
        fontFamily="Helvetica Neue, sans-serif">cGAN Input</text>

      {/* Inputs → Generator */}
      <Arrow x1={130} y1={50}  x2={192} y2={80}  color="#9CA3AF" />
      <Arrow x1={130} y1={100} x2={192} y2={90}  color="#2563EB" />

      {/* ── Row 2: Generator & Discriminator ── */}
      <Node x={250} y={85} w={120} h={36} label="Generator  G" scheme="generator" active={isActive('generator')} />
      <Node x={440} y={55} w={120} h={36} label="Discriminator  D" scheme="discriminator" active={isActive('discriminator')} />

      {/* Generator → Synthetic samples */}
      <Arrow x1={310} y1={85} x2={370} y2={85} label="Synthetic  x̃" color="#1A1A1A" />

      {/* Synthetic → Discriminator */}
      <Arrow x1={400} y1={78} x2={380} y2={55} color="#EA580C" />

      {/* ── Replay Pipeline ── */}
      <Node x={250} y={185} w={120} h={36} label="Replay Pipeline" scheme="replay" active={isActive('replay_pipeline')} />

      {/* Synthetic → Replay */}
      <Arrow x1={310} y1={103} x2={310} y2={167} label="Generated  x̃" color="#7C3AED" />

      {/* Real data → Replay */}
      <Node x={80} y={185} w={110} h={32} label="Real Data  (Task T)" sublabel="new task" scheme="input" />
      <Arrow x1={135} y1={185} x2={190} y2={185} label="New samples" color="#9CA3AF" />

      {/* ── Classifier ── */}
      <Node x={440} y={185} w={120} h={36} label="Classifier  C" scheme="classifier" active={isActive('classifier')} />

      {/* Replay → Classifier */}
      <Arrow x1={310} y1={185} x2={380} y2={185} label="Mixed batch" color="#0F766E" />

      {/* Discriminator ↔ Generator (adversarial) */}
      <path d="M440,73 C490,73 490,20 250,20 C120,20 80,20 80,50" fill="none"
        stroke="#EA580C" strokeWidth={1.2} strokeDasharray="4 3" markerEnd="url(#arrowhead)" />
      <text x={310} y={14} textAnchor="middle" fill="#EA580C" fontSize={9} fontWeight={600}
        fontFamily="Helvetica Neue, sans-serif">Adversarial gradient</text>

      {/* Classifier feedback → Replay */}
      <path d="M440,203 C440,240 310,240 310,203" fill="none"
        stroke="#0F766E" strokeWidth={1.2} strokeDasharray="4 3" markerEnd="url(#arrowhead)" />
      <text x={375} y={252} textAnchor="middle" fill="#0F766E" fontSize={9} fontWeight={600}
        fontFamily="Helvetica Neue, sans-serif">Class boundaries</text>

      {/* ── Legend ── */}
      {[
        { color: '#1A1A1A', label: 'Generator' },
        { color: '#EA580C', label: 'Discriminator' },
        { color: '#0F766E', label: 'Classifier' },
        { color: '#7C3AED', label: 'Replay Pipeline' },
      ].map((item, i) => (
        <g key={item.label} transform={`translate(${20 + i * 132}, 278)`}>
          <rect x={0} y={0} width={10} height={10} rx={2} fill={item.color} />
          <text x={14} y={9} fill="#9CA3AF" fontSize={9} fontWeight={500}
            fontFamily="Helvetica Neue, sans-serif">{item.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function ArchitectureExplorer() {
  const [selected, setSelected] = useState<string>('generator');
  const components = architectureData.components as ArchitectureComponent[];
  const active = components.find(c => c.id === selected)!;

  return (
    <section id="architecture" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="System Architecture"
          title="Interactive Architecture Explorer"
          subtitle="Click any component to explore its role in the cGAN replay pipeline. Both Generator and Discriminator are conditioned on class labels — eliminating replay ambiguity."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 380px',
            gap: '28px',
            alignItems: 'start',
          }}
          className="arch-grid"
        >
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Pipeline diagram */}
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '24px 20px 16px',
              }}
            >
              <div style={{
                fontSize: '11px', fontWeight: 700, letterSpacing: '0.07em',
                textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '16px',
              }}>
                cGAN Training Pipeline
              </div>
              <CGANPipelineDiagram activeId={selected} />
            </div>

            {/* Component selector strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }} className="comp-strip">
              {components.map(comp => {
                const Icon = ICON_MAP[comp.icon] || Cpu;
                const isAct = selected === comp.id;
                const scheme = (C as Record<string, typeof C.generator>)[
                  comp.id === 'replay_pipeline' ? 'replay' :
                  comp.id === 'discriminator' ? 'discriminator' :
                  comp.id === 'classifier' ? 'classifier' : 'generator'
                ];
                return (
                  <motion.button
                    key={comp.id}
                    onClick={() => setSelected(comp.id)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: isAct ? scheme.fill : '#fff',
                      border: `1.5px solid ${isAct ? scheme.fill : 'var(--border)'}`,
                      borderRadius: '8px',
                      padding: '14px 12px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '6px', margin: '0 auto 8px',
                      background: isAct ? 'rgba(255,255,255,0.15)' : scheme.light,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={14} color={isAct ? '#fff' : scheme.fill} />
                    </div>
                    <div style={{
                      fontSize: '11px', fontWeight: 700, lineHeight: 1.3,
                      color: isAct ? '#fff' : 'var(--text-primary)',
                    }}>
                      {comp.label.replace(' (G)', '').replace(' (D)', '').replace(' (C)', '')}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right: Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '24px',
                position: 'sticky',
                top: '72px',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{
                  width: '34px', height: '34px', borderRadius: '8px', background: active.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {(() => { const Icon = ICON_MAP[active.icon] || Cpu; return <Icon size={17} color="#fff" />; })()}
                </div>
                <h3 style={{ margin: 0, fontSize: '15px', letterSpacing: '-0.01em' }}>{active.label}</h3>
              </div>

              {[
                { key: 'Purpose', value: <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{active.purpose}</p> },
                { key: 'Inputs', value: (
                  <ul style={{ margin: 0, padding: '0 0 0 14px' }}>
                    {active.inputs.map(inp => <li key={inp} style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '3px' }}>{inp}</li>)}
                  </ul>
                )},
                { key: 'Outputs', value: (
                  <ul style={{ margin: 0, padding: '0 0 0 14px' }}>
                    {active.outputs.map(out => <li key={out} style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '3px' }}>{out}</li>)}
                  </ul>
                )},
                { key: 'Objective', value: <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{active.trainingObjective}</p> },
              ].map(row => (
                <div key={row.key} style={{ marginBottom: '14px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: active.color, marginBottom: '5px' }}>
                    {row.key}
                  </div>
                  {row.value}
                </div>
              ))}

              <div style={{ marginTop: '4px', padding: '12px 14px', background: 'var(--bg-secondary)', borderRadius: '7px', borderLeft: `3px solid ${active.color}` }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '5px' }}>
                  Implementation
                </div>
                <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{active.details}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) { .arch-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 600px) { .comp-strip { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}

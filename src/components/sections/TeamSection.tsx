'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import teamData from '@/data/team.json';
import type { TeamData } from '@/types';

const data = teamData as TeamData;

const AVATAR_BG = ['#2563EB', '#0F766E', '#7C3AED', '#EA580C', '#1A1A1A'];

export default function TeamSection() {
  return (
    <section id="team" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Team"
          title="Research Team"
          subtitle={`${data.course} · ${data.institution} · ${data.year}`}
        />

        {/* Member cards — name only */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '32px',
          }}
        >
          {data.members.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.3 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '16px 22px',
                flex: '1 1 160px',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: AVATAR_BG[i % AVATAR_BG.length],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#fff',
                  flexShrink: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                {member.name[0]}
              </div>
              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.01em',
                }}
              >
                {member.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Mentor + institution row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          {/* Mentor */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '240px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 700,
                color: '#fff',
                flexShrink: 0,
              }}
            >
              B
            </div>
            <div>
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: 'var(--text-tertiary)',
                  marginBottom: '3px',
                }}
              >
                Faculty Mentor
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>
                {data.mentor.name}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '1px' }}>
                {data.mentor.title} · {data.mentor.institution}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: '1px', height: '40px', background: 'var(--border)' }} />

          {/* Project info chips */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { label: 'Institution', value: data.institution },
              { label: 'Base Paper', value: 'AAAI 2025' },
              { label: 'Contribution', value: 'cGAN Replay' },
            ].map(item => (
              <div
                key={item.label}
                style={{
                  padding: '8px 14px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '7px',
                }}
              >
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--text-tertiary)',
                    marginBottom: '2px',
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

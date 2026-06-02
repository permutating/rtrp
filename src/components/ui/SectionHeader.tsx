'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-10 ${align === 'center' ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {eyebrow && (
        <div
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--blue)',
            marginBottom: '10px',
          }}
        >
          {eyebrow}
        </div>
      )}
      <h2 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>{title}</h2>
      {subtitle && (
        <p style={{ maxWidth: '580px', color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.65 }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

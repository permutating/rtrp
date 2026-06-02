'use client';

import { motion } from 'framer-motion';

interface MetricCardProps {
  value: string;
  label: string;
  sub?: string;
  color?: string;
  delay?: number;
}

export default function MetricCard({ value, label, sub, color = '#1A1A1A', delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
    >
      <div className="metric-value" style={{ color }}>{value}</div>
      <div className="metric-label">{label}</div>
      {sub && <div className="metric-sub">{sub}</div>}
    </motion.div>
  );
}

'use client';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'teal' | 'orange' | 'purple' | 'gray';
}

export default function Badge({ children, variant = 'gray' }: BadgeProps) {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
}

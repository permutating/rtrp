import { ShieldAlert } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
        padding: '40px 0',
      }}
    >
      <div className="container-main">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  background: 'var(--text-primary)',
                  borderRadius: '5px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShieldAlert size={12} color="#fff" strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>MalCL</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)', margin: 0 }}>
              Continual Malware Classification using GAN-Based Generative Replay.
              <br />
              Research project extending MalCL (AAAI 2025) · KMIT
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: 'var(--text-tertiary)',
                marginBottom: '6px',
              }}
            >
              Key Result
            </div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--teal)', letterSpacing: '-0.04em' }}>
              72.0%
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Mean Accuracy · 11 Tasks</div>
          </div>
        </div>
        <div
          style={{
            borderTop: '1px solid var(--border)',
            marginTop: '28px',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '12px',
            color: 'var(--text-tertiary)',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span>© 2025 MalCL Research Team · KMIT. All rights reserved.</span>
          <span>Based on MalCL, AAAI 2025 · Mentored by Dr. Badrinath</span>
        </div>
      </div>
    </footer>
  );
}

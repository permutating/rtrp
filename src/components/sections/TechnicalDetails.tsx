'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import Accordion from '@/components/ui/Accordion';
import technicalData from '@/data/technical.json';
import type { TechnicalData } from '@/types';

const data = technicalData as TechnicalData;

export default function TechnicalDetails() {
  const accordionItems = data.sections.map(section => ({
    title: section.title,
    children: (
      <table className="table-clean" style={{ margin: 0 }}>
        <tbody>
          {section.items.map(item => (
            <tr key={item.key}>
              <td style={{ width: '220px', fontWeight: 600, fontSize: '13px', color: 'var(--text-primary)', paddingLeft: 0 }}>
                {item.key}
              </td>
              <td style={{ paddingRight: 0 }}>
                <code
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    padding: '2px 7px',
                    fontSize: '12.5px',
                    color: 'var(--text-primary)',
                    fontFamily: '"SF Mono", "Fira Code", Consolas, monospace',
                  }}
                >
                  {item.value}
                </code>
                {item.note && (
                  <span style={{ marginLeft: '8px', fontSize: '12px', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                    {item.note}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  }));

  return (
    <section id="technical" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container-main">
        <SectionHeader
          eyebrow="Technical Details"
          title="Hyperparameters & Configuration"
          subtitle="Complete technical specification of the experimental setup. Expand each category to view the full configuration."
        />

        <div style={{ maxWidth: '860px' }}>
          <Accordion items={accordionItems} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}

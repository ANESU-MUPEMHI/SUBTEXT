import React from 'react';
import { ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import type { CreativeRewrite } from '../types';

interface CreativeSandboxProps {
  currentLyric: string;
  rewrites: CreativeRewrite[];
  onPromoteVariation: (variation: string) => void;
}

interface QuickLever {
  label: string;
  apply: (lyric: string) => string | null;
}

const QUICK_LEVERS: QuickLever[] = [
  {
    label: "won't → can't",
    apply: (l) => (/\bwon't\b|\bwont\b/i.test(l) ? l.replace(/\bwon't\b|\bwont\b/i, "can't") : null),
  },
  {
    label: "can't → won't",
    apply: (l) => (/\bcan't\b|\bcant\b/i.test(l) ? l.replace(/\bcan't\b|\bcant\b/i, "won't") : null),
  },
  {
    label: "won't → didn't",
    apply: (l) => (/\bwon't\b|\bwont\b/i.test(l) ? l.replace(/\bwon't\b|\bwont\b/i, "didn't") : null),
  },
  {
    label: 'But → Still',
    apply: (l) => (/\bBut\b/.test(l) ? l.replace(/\bBut\b/, 'Still,') : null),
  },
  {
    label: "shouldn't → couldn't",
    apply: (l) => (/\bshouldn't\b/i.test(l) ? l.replace(/\bshouldn't\b/i, "couldn't") : null),
  },
  {
    label: 'Flip You ↔ I/Me',
    apply: (l) => {
      if (!(/\byou\b/i.test(l) && /\b(i|me)\b/i.test(l))) return null;
      return l
        .replace(/\byou\b/gi, '__TEMP_I__')
        .replace(/\bme\b/gi, '__TEMP_YOU_OBJ__')
        .replace(/\bI\b/g, '__TEMP_YOU_SUBJ__')
        .replace(/__TEMP_I__/g, 'I')
        .replace(/__TEMP_YOU_OBJ__/g, 'you')
        .replace(/__TEMP_YOU_SUBJ__/g, 'you');
    },
  },
];

export const CreativeSandbox: React.FC<CreativeSandboxProps> = ({
  currentLyric,
  rewrites,
  onPromoteVariation,
}) => {
  const availableLevers = QUICK_LEVERS.map((lever) => ({
    label: lever.label,
    result: lever.apply(currentLyric),
  })).filter((item): item is { label: string; result: string } => Boolean(item.result));

  return (
    <section className="sandbox-section" aria-label="Creative Rewrite Sandbox">
      <div className="sandbox-header">
        <div>
          <div className="pillar-index-inline">
            <span className="pillar-num">06</span>
            <Sparkles size={15} className="pillar-icon" />
            <span className="eyebrow-tag">ONE-ELEMENT MUTATIONS</span>
          </div>
          <h3 className="sandbox-title">Creative Rewrite Sandbox</h3>
          <p className="sandbox-subtitle">
            Change a single grammatical hinge—a modal, tense, subject, or pivot word—and watch the
            entire song&apos;s emotional story shift.
          </p>
        </div>

        {availableLevers.length > 0 && (
          <div className="quick-levers">
            <span className="levers-label">
              <Shuffle size={12} /> Quick Levers
            </span>
            <div className="levers-row">
              {availableLevers.map((lever) => (
                <button
                  key={lever.label}
                  type="button"
                  className="lever-chip"
                  onClick={() => onPromoteVariation(lever.result)}
                  title={`Test "${lever.result}"`}
                >
                  {lever.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rewrites-grid">
        {rewrites.map((item, idx) => (
          <article key={`${item.variation}-${idx}`} className="rewrite-card">
            <div className="rewrite-card-top">
              <span className="variation-badge">TAKE {String(idx + 1).padStart(2, '0')}</span>
              <button
                type="button"
                className="promote-btn"
                onClick={() => onPromoteVariation(item.variation)}
              >
                <span>Analyze This Take</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            {item.original_line &&
              item.original_line.trim().toLowerCase() !== currentLyric.trim().toLowerCase() && (
                <div className="rewrite-original-line">
                  <span className="original-label">FROM:</span> “{item.original_line}”
                </div>
              )}

            <blockquote className="rewrite-quote">“{item.variation}”</blockquote>

            <div className="shift-tag">{item.grammatical_shift}</div>

            <p className="rewrite-meaning">{item.new_meaning}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

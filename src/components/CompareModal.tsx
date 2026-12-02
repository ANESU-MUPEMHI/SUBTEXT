import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Columns2, Ghost, X } from 'lucide-react';
import { analyzeLyricLocally } from '../engine/localAnalyzer';
import { buildPerspectiveLedger } from '../engine/perspectiveParser';

interface CompareModalProps {
  open: boolean;
  onClose: () => void;
  onOpenInStudio: (lyric: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ open, onClose, onOpenInStudio }) => {
  const [lineA, setLineA] = useState("Why won't you stay with me?");
  const [lineB, setLineB] = useState('My daddy was a bedroom bully');

  const dataA = useMemo(() => {
    const clean = lineA.trim() || "Why won't you stay with me?";
    return {
      analysis: analyzeLyricLocally(clean),
      perspective: buildPerspectiveLedger(clean),
    };
  }, [lineA]);

  const dataB = useMemo(() => {
    const clean = lineB.trim() || 'My daddy was a bedroom bully';
    return {
      analysis: analyzeLyricLocally(clean),
      perspective: buildPerspectiveLedger(clean),
    };
  }, [lineB]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Compare Two Lyric Lines"
      onClick={onClose}
    >
      <div className="compare-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="drawer-title-group">
            <Columns2 size={18} />
            <div>
              <span className="eyebrow-tag">GRAMMATICAL CONTRAST LAB</span>
              <h2 className="modal-title">Compare Two Lyric Structures Side by Side</h2>
            </div>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close comparator">
            <X size={18} />
          </button>
        </div>

        <div className="compare-body">
          <div className="compare-inputs">
            <div className="compare-input-col">
              <label className="field-label" htmlFor="compare-line-a">
                Line A
              </label>
              <input
                id="compare-line-a"
                type="text"
                className="text-input compare-lyric-field"
                value={lineA}
                onChange={(e) => setLineA(e.target.value)}
              />
            </div>

            <div className="compare-input-col">
              <label className="field-label" htmlFor="compare-line-b">
                Line B
              </label>
              <input
                id="compare-line-b"
                type="text"
                className="text-input compare-lyric-field"
                value={lineB}
                onChange={(e) => setLineB(e.target.value)}
              />
            </div>
          </div>

          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Lyric Line</th>
                  <th>Explicit Subject</th>
                  <th>Second / Hidden Perspective</th>
                  <th>Grammatical Nuance Exposed</th>
                  <th aria-label="Action" />
                </tr>
              </thead>
              <tbody>
                {[
                  { lyric: lineA, data: dataA },
                  { lyric: lineB, data: dataB },
                ].map(({ lyric, data }, index) => (
                  <tr key={index}>
                    <td className="compare-quote-cell">
                      <span>“{lyric}”</span>
                      <div className="compare-framing-chip">{data.perspective.framingMode}</div>
                    </td>
                    <td>
                      <strong className="s1-text">{data.analysis.relational_dynamics.explicit_agent}</strong>
                    </td>
                    <td>
                      <div className="compare-second-col">
                        <span className="s2-text">{data.analysis.relational_dynamics.explicit_recipient}</span>
                        {data.perspective.hiddenPerspectives.length > 0 && (
                          <div className="compare-hidden-pills">
                            {data.perspective.hiddenPerspectives.map((hp) => (
                              <span key={hp.id} className="compare-ghost-pill">
                                <Ghost size={11} />
                                {hp.trigger} → {hp.inferredSubject}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="compare-nuance-cell">
                      <strong>{data.perspective.framingMode}:</strong> {data.perspective.framingSummary}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="ghost-action-btn"
                        onClick={() => {
                          onOpenInStudio(lyric);
                          onClose();
                        }}
                      >
                        <span>Studio</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

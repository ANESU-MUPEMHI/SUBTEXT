import React from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  EyeOff,
  Flame,
  Ghost,
  Plus,
  Sparkles,
  Tag,
  X,
  Zap,
} from 'lucide-react';
import type { PerspectiveSummary, PerspectiveTokenKind } from '../types';

interface PerspectiveLedgerProps {
  perspective: PerspectiveSummary;
  showVerbs: boolean;
  showNouns: boolean;
  onToggleVerbs: () => void;
  onToggleNouns: () => void;
  onMoveTokenNextColumn: (rowId: string, fromColId: string) => void;
  onRotateColumns: () => void;
  onAddSubjectColumn: () => void;
  onRemoveSubjectColumn: (colId: string) => void;
}

function renderAnnotatedPhrase(phrase: string, modalWord?: string, relationalNoun?: string) {
  if (phrase === '—') return phrase;

  const targets: Array<{ word: string; className: string; title: string }> = [];
  if (modalWord) {
    targets.push({
      word: modalWord,
      className: 'ledger-modal-mark',
      title: 'Modal / Auxiliary Verb',
    });
  }
  if (relationalNoun) {
    targets.push({
      word: relationalNoun,
      className: 'ledger-relational-mark',
      title: 'Relational Noun (implies an unseen counterpart)',
    });
  }

  if (targets.length === 0) return phrase;

  const escapedPattern = targets
    .map((t) => t.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const regex = new RegExp(`(${escapedPattern})`, 'gi');
  const parts = phrase.split(regex);

  return parts.map((part, idx) => {
    const match = targets.find((t) => t.word.toLowerCase() === part.toLowerCase());
    if (match) {
      return (
        <mark key={idx} className={match.className} title={match.title}>
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function kindClass(kind?: PerspectiveTokenKind): string {
  if (kind === 'implied') return 'is-implied';
  if (kind === 'possessive') return 'is-possessive';
  if (kind === 'inverted') return 'is-inverted';
  return 'is-explicit';
}

function kindBadgeLabel(kind?: PerspectiveTokenKind, note?: string): string | null {
  if (note) return note;
  if (kind === 'implied') return 'IMPLIED';
  if (kind === 'possessive') return 'HIDDEN';
  if (kind === 'inverted') return 'SUBJ-IN-OBJ';
  return null;
}

export const PerspectiveLedger: React.FC<PerspectiveLedgerProps> = ({
  perspective,
  showVerbs,
  showNouns,
  onToggleVerbs,
  onToggleNouns,
  onMoveTokenNextColumn,
  onRotateColumns,
  onAddSubjectColumn,
  onRemoveSubjectColumn,
}) => {
  const {
    columns,
    rows,
    framingMode,
    dialectLabel,
    perspectiveArc,
    hiddenPerspectives,
    craftInnovations,
  } = perspective;

  const isMultiLineScore = rows.length >= 3 && rows.some((r) => r.lineIndex >= 2);

  // Build dynamic CSS grid columns: [Clause/Line] [Verbs?] [Nouns?] [Subject 1..N]
  const trackParts: string[] = [
    isMultiLineScore ? 'minmax(175px, 1.5fr)' : 'minmax(118px, 1.15fr)',
  ];
  let minWidthPx = isMultiLineScore ? 175 : 118;

  if (showVerbs) {
    trackParts.push('minmax(132px, 1.05fr)');
    minWidthPx += 134;
  }
  if (showNouns) {
    trackParts.push('minmax(112px, 1fr)');
    minWidthPx += 114;
  }

  const subjectWidth = columns.length >= 4 ? 94 : 102;
  trackParts.push(`repeat(${columns.length}, minmax(${subjectWidth}px, 1fr))`);
  minWidthPx += columns.length * (subjectWidth + 4);

  const gridStyle: React.CSSProperties = {
    gridTemplateColumns: trackParts.join(' '),
    minWidth: `${minWidthPx}px`,
  };

  const titleRange =
    columns.length === 2 ? 'Subject 1 / Subject 2 Ledger' : `Subject 1–${columns.length} Ledger`;

  return (
    <section className="ledger-panel" aria-label="Relational Perspective Matrix">
      <div className="ledger-header">
        <div>
          <div className="ledger-eyebrow-row">
            <span className="eyebrow-tag">LYRICAL ARCHITECTURE MATRIX</span>
            <span className="subject-count-badge">{columns.length} Subjects</span>
            <span
              className={`framing-badge ${
                hiddenPerspectives.length > 0 || craftInnovations.length > 0 ? 'has-hidden' : ''
              }`}
            >
              {framingMode}
            </span>
          </div>
          <h2 className="panel-title">{titleRange}</h2>
        </div>

        <div className="ledger-header-actions">
          <button
            type="button"
            className={`col-toggle-pill ${showVerbs ? 'active-verb' : ''}`}
            onClick={onToggleVerbs}
            title="Toggle Verbs (Action) column"
          >
            <Zap size={12} />
            <span>Verbs</span>
          </button>
          <button
            type="button"
            className={`col-toggle-pill ${showNouns ? 'active-noun' : ''}`}
            onClick={onToggleNouns}
            title="Toggle Nouns / Imagery column"
          >
            <Tag size={12} />
            <span>Nouns</span>
          </button>
          <button
            type="button"
            className="ghost-action-btn"
            onClick={onAddSubjectColumn}
            title="Add an extra Subject column manually"
          >
            <Plus size={14} />
            <span>Add Subject</span>
          </button>
          <button
            type="button"
            className="ghost-action-btn"
            onClick={onRotateColumns}
            title="Shift / rotate Subject columns"
          >
            <ArrowLeftRight size={14} />
            <span>{columns.length === 2 ? 'Flip' : 'Rotate'}</span>
          </button>
        </div>
      </div>

      {/* Dialect Banner + Perspective Expansion Arc (when detected) */}
      {(dialectLabel || perspectiveArc.length > 0) && (
        <div className="dialect-arc-strip">
          {dialectLabel && (
            <div className="dialect-pill">
              <Flame size={13} />
              <span>
                <strong>Dialect / Craft:</strong> {dialectLabel}
              </span>
            </div>
          )}
          {perspectiveArc.length > 0 && (
            <div className="arc-flow" aria-label="Perspective evolution arc">
              <span className="arc-label">ARC</span>
              {perspectiveArc.map((step, i) => (
                <React.Fragment key={step}>
                  <span className="arc-step">{step}</span>
                  {i < perspectiveArc.length - 1 && <ArrowRight size={12} className="arc-arrow" />}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      )}

      <p className="ledger-caption">
        Maps kinetic verbs, symbolic nouns, and explicit/hidden perspectives row by row. Click any
        subject token to move it across columns.
      </p>

      <div className="drafting-sheet">
        <div className="ledger-grid ledger-grid-head" style={gridStyle}>
          <div className="ledger-cell ledger-cell-phrase head-label">
            {isMultiLineScore ? 'Lyric Line' : 'Clause / Stem'}
          </div>

          {showVerbs && (
            <div className="ledger-cell ledger-cell-grammar head-label">
              <Zap size={12} className="grammar-head-icon verb-icon" />
              <span>Verbs (Action)</span>
            </div>
          )}

          {showNouns && (
            <div className="ledger-cell ledger-cell-grammar head-label">
              <Tag size={12} className="grammar-head-icon noun-icon" />
              <span>Nouns</span>
            </div>
          )}

          {columns.map((col) => (
            <div key={col.id} className="ledger-cell ledger-cell-subject head-label">
              <div className="subject-head-stack">
                <div className="subject-head-top">
                  <span className={`dot dot-col-${col.colorIndex}`} />
                  <span>{col.shortLabel}</span>
                  {col.isManual && columns.length > 2 && (
                    <button
                      type="button"
                      className="col-remove-btn"
                      onClick={() => onRemoveSubjectColumn(col.id)}
                      aria-label={`Remove ${col.shortLabel}`}
                      title={`Remove ${col.shortLabel}`}
                    >
                      <X size={11} />
                    </button>
                  )}
                </div>
                <span className="subject-role-hint">{col.roleHint}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="ledger-body">
          {rows.length === 0 ? (
            <div className="ledger-empty">
              <Sparkles size={16} />
              <span>Type a lyric line or verse above to plot verbs, nouns, and subjects.</span>
            </div>
          ) : (
            rows.map((row, idx) => {
              const prevRow = idx > 0 ? rows[idx - 1] : null;
              const isNewLine = !isMultiLineScore && prevRow && prevRow.lineIndex !== row.lineIndex;

              return (
                <div
                  key={row.id}
                  className={`ledger-grid ledger-row ${isNewLine ? 'ledger-line-break' : ''}`}
                  style={gridStyle}
                >
                  <div className="ledger-cell ledger-cell-phrase">
                    {isMultiLineScore && (
                      <span className="line-num-gutter">{String(idx + 1).padStart(2, '0')}</span>
                    )}
                    <span className="phrase-text">
                      {row.pivotWord && (
                        <span className="matrix-pivot-tag" title={`Pivot trigger: "${row.pivotWord}"`}>
                          PIVOT
                        </span>
                      )}
                      {renderAnnotatedPhrase(row.phrase, row.modalWord, row.relationalNoun)}
                    </span>
                  </div>

                  {showVerbs && (
                    <div className="ledger-cell ledger-cell-grammar">
                      {row.verbs.length === 0 ? (
                        <span className="empty-dash">—</span>
                      ) : (
                        <div className="word-chip-stack">
                          {row.verbs.map((v, vi) => (
                            <span
                              key={`${v.text}-${vi}`}
                              className={`grammar-chip verb-grammar-chip ${
                                v.tag ? `tag-${v.tag.toLowerCase()}` : ''
                              }`}
                            >
                              <span>{v.text}</span>
                              {v.tag && <em className="chip-tag">{v.tag}</em>}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {showNouns && (
                    <div className="ledger-cell ledger-cell-grammar">
                      {row.nouns.length === 0 ? (
                        <span className="empty-dash">—</span>
                      ) : (
                        <div className="word-chip-stack">
                          {row.nouns.map((n, ni) => (
                            <span
                              key={`${n.text}-${ni}`}
                              className={`grammar-chip noun-grammar-chip ${
                                n.tag ? `tag-${n.tag.toLowerCase()}` : ''
                              }`}
                            >
                              <span>{n.text}</span>
                              {n.tag && <em className="chip-tag">{n.tag}</em>}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {columns.map((col) => {
                    const token = row.cells[col.id];
                    const badge = token ? kindBadgeLabel(token.kind, token.note) : null;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        className={`ledger-cell ledger-cell-subject ${token ? 'has-token' : ''}`}
                        onClick={() => token && onMoveTokenNextColumn(row.id, col.id)}
                        disabled={!token}
                        title={
                          token
                            ? `Click to shift "${token.text}" to the next Subject column`
                            : 'Empty'
                        }
                      >
                        {token && (
                          <span
                            className={`subject-pill col-pill-${col.colorIndex} ${kindClass(
                              token.kind
                            )}`}
                          >
                            <span>{token.text}</span>
                            {badge && <em className="pill-micro-tag">{badge}</em>}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}

          {/* Extended vertical drafting rails */}
          <div className="ledger-grid ledger-tail" style={gridStyle} aria-hidden="true">
            <div className="ledger-cell ledger-cell-phrase" />
            {showVerbs && <div className="ledger-cell ledger-cell-grammar" />}
            {showNouns && <div className="ledger-cell ledger-cell-grammar" />}
            {columns.map((col) => (
              <div key={col.id} className="ledger-cell ledger-cell-subject" />
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Column Grammatical Gravity Bar */}
      <div className="power-meter">
        <div className="power-meter-legend">
          {columns.map((col) => (
            <span key={col.id} className={`legend-item col-text-${col.colorIndex}`}>
              <span className={`dot dot-col-${col.colorIndex}`} />
              <span>
                {col.shortLabel} {col.roleHint} · <strong>{col.anchorCount}</strong>
              </span>
            </span>
          ))}
        </div>
        <div
          className="power-track"
          role="img"
          aria-label={`Grammatical gravity across ${columns.length} subjects`}
        >
          {columns.map((col) => (
            <div
              key={col.id}
              className={`power-segment col-fill-${col.colorIndex}`}
              style={{ width: `${col.percentage}%` }}
              title={`${col.shortLabel} ${col.roleHint}: ${col.anchorCount} anchors (${col.percentage}%)`}
            />
          ))}
        </div>
      </div>

      {/* Dialect & Intentional Rule-Breaking Innovations */}
      {craftInnovations.length > 0 && (
        <div className="craft-innovations-box">
          <div className="hidden-box-head">
            <span className="craft-head-label">
              <Flame size={14} />
              <span>INTENTIONAL RULE-BREAKING &amp; DIALECT CRAFT</span>
            </span>
            <span className="craft-count-pill">{craftInnovations.length} spotlighted</span>
          </div>
          <ul className="hidden-list">
            {craftInnovations.map((item) => (
              <li key={item.id} className="craft-item">
                <div className="hidden-item-top">
                  <span className="craft-kind-tag">{item.badge}</span>
                  <code className="hidden-trigger">{item.trigger}</code>
                </div>
                <p className="hidden-explanation">{item.explanation}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Hidden Subjects & Implied Perspectives Panel */}
      <div className={`hidden-perspectives-box ${hiddenPerspectives.length > 0 ? 'detected' : ''}`}>
        <div className="hidden-box-head">
          <span className="hidden-head-label">
            {hiddenPerspectives.length > 0 ? <Ghost size={14} /> : <EyeOff size={14} />}
            <span>HIDDEN SUBJECTS &amp; IMPLIED PERSPECTIVES</span>
          </span>
          <span className="hidden-count-pill">{hiddenPerspectives.length} detected</span>
        </div>

        {hiddenPerspectives.length === 0 ? (
          <p className="hidden-empty-note">
            No hidden subjects detected—all perspectives are explicitly named on the page for direct,
            real-time tension.
          </p>
        ) : (
          <ul className="hidden-list">
            {hiddenPerspectives.map((item) => (
              <li key={item.id} className="hidden-item">
                <div className="hidden-item-top">
                  <span className={`hidden-kind-tag ${item.kind}`}>
                    {item.kind === 'possessive_observer'
                      ? 'POSSESSIVE OBSERVER'
                      : item.kind === 'relational_noun'
                        ? 'RELATIONAL NOUN'
                        : 'IMPLIED IMPERATIVE'}
                  </span>
                  <code className="hidden-trigger">“{item.trigger}”</code>
                  <span className="hidden-arrow">→</span>
                  <strong className="hidden-inferred">{item.inferredSubject}</strong>
                </div>
                <p className="hidden-explanation">{item.explanation}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

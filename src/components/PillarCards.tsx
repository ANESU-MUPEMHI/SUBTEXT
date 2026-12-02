import React from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Flame,
  Ghost,
  GitBranch,
  Scale,
} from 'lucide-react';
import type { LyricAnalysis } from '../types';

interface PillarCardsProps {
  analysis: LyricAnalysis;
}

function estimateProximityPercent(tenseLabel: string): { percent: number; marker: string } {
  const lower = tenseLabel.toLowerCase();
  if (lower.includes('past') && !lower.includes('present') && !lower.includes('shift') && !lower.includes('->')) {
    return { percent: 84, marker: 'Retrospective Distance' };
  }
  if (lower.includes('perfect') || lower.includes('shift') || lower.includes('mixed') || lower.includes('->')) {
    return { percent: 52, marker: 'Bridging Time' };
  }
  if (lower.includes('conditional') || lower.includes('hypothetical') || lower.includes('irrealis')) {
    return { percent: 68, marker: 'Guarded Rehearsal' };
  }
  return { percent: 16, marker: 'Immediate Crisis' };
}

export const PillarCards: React.FC<PillarCardsProps> = ({ analysis }) => {
  const proximity = estimateProximityPercent(analysis.tense_and_distance.tense);
  const { relational_dynamics, stylistic_grammar, modal_and_agency, tense_and_distance, setup_and_payoff } =
    analysis;

  return (
    <div className="pillars-grid">
      {/* Pillar 01: Relational Dynamics (Explicit & Hidden Subjects) */}
      <article className="pillar-card pillar-relational">
        <header className="pillar-header">
          <div className="pillar-index">
            <span className="pillar-num">01</span>
            <Scale size={15} className="pillar-icon" />
          </div>
          <div>
            <span className="eyebrow-tag">EXPLICIT &amp; HIDDEN SUBJECTS</span>
            <h3 className="pillar-title">Relational Dynamics</h3>
          </div>
        </header>

        <div className="power-flow-strip">
          <div className="role-box role-agent">
            <span className="role-micro">EXPLICIT AGENT · HOLDS POWER</span>
            <span className="role-value">{relational_dynamics.explicit_agent}</span>
          </div>
          <div className="role-arrow" aria-hidden="true">
            <ArrowRight size={16} />
          </div>
          <div className="role-box role-recipient">
            <span className="role-micro">EXPLICIT RECIPIENT · AFFECTED</span>
            <span className="role-value">{relational_dynamics.explicit_recipient}</span>
          </div>
        </div>

        {relational_dynamics.hidden_perspectives.length > 0 && (
          <div className="pillar-hidden-list">
            <span className="role-micro hidden-micro">
              <Ghost size={11} /> HIDDEN PERSPECTIVES DETECTED
            </span>
            <div className="pillar-hidden-chips">
              {relational_dynamics.hidden_perspectives.map((hp, idx) => (
                <span key={idx} className="pillar-hidden-chip">
                  {hp}
                </span>
              ))}
            </div>
          </div>
        )}

        <p className="pillar-prose">{relational_dynamics.power_analysis}</p>
      </article>

      {/* Pillar 02: Dialect & Intentional Rule-Breaking */}
      <article className="pillar-card pillar-dialect">
        <header className="pillar-header">
          <div className="pillar-index">
            <span className="pillar-num">02</span>
            <Flame size={15} className="pillar-icon" />
          </div>
          <div>
            <span className="eyebrow-tag">STYLISTIC GRAMMAR · CRAFT</span>
            <h3 className="pillar-title">Dialect &amp; Intentional Rule-Breaking</h3>
          </div>
        </header>

        <div className="dialect-device-callout">{stylistic_grammar.dialect_or_device}</div>

        <p className="pillar-prose">{stylistic_grammar.effect}</p>
      </article>

      {/* Pillar 03: Modal Verbs & Agency */}
      <article className="pillar-card pillar-modal">
        <header className="pillar-header">
          <div className="pillar-index">
            <span className="pillar-num">03</span>
            <Compass size={15} className="pillar-icon" />
          </div>
          <div>
            <span className="eyebrow-tag">VOLITION VS. CONSTRAINT</span>
            <h3 className="pillar-title">Modal Verbs &amp; Agency</h3>
          </div>
        </header>

        <div className="verb-chips">
          {modal_and_agency.key_verbs.map((verb, idx) => (
            <span key={`${verb}-${idx}`} className="verb-chip">
              {verb}
            </span>
          ))}
        </div>

        <p className="pillar-prose">{modal_and_agency.analysis}</p>
      </article>

      {/* Pillar 04: Tense & Emotional Distance */}
      <article className="pillar-card pillar-tense">
        <header className="pillar-header">
          <div className="pillar-index">
            <span className="pillar-num">04</span>
            <Clock size={15} className="pillar-icon" />
          </div>
          <div>
            <span className="eyebrow-tag">TEMPORAL PROXIMITY</span>
            <h3 className="pillar-title">Tense &amp; Emotional Distance</h3>
          </div>
        </header>

        <div className="tense-callout">{tense_and_distance.tense}</div>

        <div className="distance-scale">
          <div className="distance-scale-labels">
            <span>Immediate Pain</span>
            <span>{proximity.marker}</span>
            <span>Past Distance</span>
          </div>
          <div className="distance-rail">
            <div className="distance-pin" style={{ left: `${proximity.percent}%` }} />
          </div>
        </div>

        <p className="pillar-prose">{tense_and_distance.analysis}</p>
      </article>

      {/* Pillar 05: Setup & Payoff Mapper (Full-Width Narrative Architecture Card) */}
      <article className="pillar-card pillar-architecture">
        <header className="pillar-header">
          <div className="pillar-index">
            <span className="pillar-num">05</span>
            <GitBranch size={15} className="pillar-icon" />
          </div>
          <div>
            <span className="eyebrow-tag">NARRATIVE ARCHITECTURE</span>
            <h3 className="pillar-title">Setup &amp; Payoff Mapper</h3>
          </div>
        </header>

        <div className="setup-payoff-flow">
          <div className="arch-node arch-setup">
            <span className="arch-label">SETUP LINE(S) · TENSION</span>
            <p className="arch-quote">{setup_and_payoff.setup_line}</p>
          </div>

          <div className="arch-pivot-connector">
            <span className="pivot-micro">PIVOT TRIGGER</span>
            <div className="pivot-hinge-pill">{setup_and_payoff.pivot_trigger}</div>
            <ArrowRight size={16} className="pivot-arrow-icon" />
          </div>

          <div className="arch-node arch-payoff">
            <span className="arch-label">PAYOFF LINE(S) · TURN / PUNCH</span>
            <p className="arch-quote">{setup_and_payoff.payoff_line}</p>
          </div>
        </div>

        <p className="pillar-prose arch-explanation">{setup_and_payoff.structural_explanation}</p>
      </article>
    </div>
  );
};

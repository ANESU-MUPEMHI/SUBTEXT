export interface RelationalDynamics {
  explicit_agent: string;
  explicit_recipient: string;
  hidden_perspectives: string[];
  power_analysis: string;
}

export interface StylisticGrammar {
  dialect_or_device: string;
  effect: string;
}

export interface ModalAndAgency {
  key_verbs: string[];
  analysis: string;
}

export interface TenseAndDistance {
  tense: string;
  analysis: string;
}

export interface SetupAndPayoff {
  setup_line: string;
  pivot_trigger: string;
  payoff_line: string;
  structural_explanation: string;
}

export interface CreativeRewrite {
  original_line: string;
  variation: string;
  grammatical_shift: string;
  new_meaning: string;
}

export interface LyricAnalysis {
  lyrics_analyzed: string;
  relational_dynamics: RelationalDynamics;
  stylistic_grammar: StylisticGrammar;
  modal_and_agency: ModalAndAgency;
  tense_and_distance: TenseAndDistance;
  setup_and_payoff: SetupAndPayoff;
  creative_rewrites: CreativeRewrite[];
}

export type PerspectiveTokenKind = 'explicit' | 'possessive' | 'implied' | 'inverted';

export interface HiddenPerspective {
  id: string;
  trigger: string;
  kind: 'possessive_observer' | 'relational_noun' | 'implied_imperative';
  inferredSubject: string;
  explanation: string;
}

export interface CraftInnovation {
  id: string;
  category: 'dialect_inversion' | 'verb_conversion' | 'passive_transfer' | 'aave_aspect' | 'collective_arc';
  badge: string;
  trigger: string;
  explanation: string;
}

export interface ExtractedWord {
  text: string;
  tag?: string;
}

export interface SubjectColumn {
  id: string;
  index: number;
  key: string;
  shortLabel: string;
  roleHint: string;
  colorIndex: number;
  anchorCount: number;
  percentage: number;
  isManual?: boolean;
}

export interface CellToken {
  text: string;
  kind: PerspectiveTokenKind;
  note?: string;
}

export interface PerspectiveRow {
  id: string;
  phrase: string;
  verbs: ExtractedWord[];
  nouns: ExtractedWord[];
  cells: Record<string, CellToken | undefined>;
  modalWord?: string;
  relationalNoun?: string;
  pivotWord?: string;
  lineIndex: number;
}

export type FramingMode =
  | 'Direct Confrontation'
  | 'Third-Person Storytelling'
  | 'Internal Monologue'
  | 'Ensemble Perspective'
  | 'Liberation Arc';

export interface PerspectiveSummary {
  columns: SubjectColumn[];
  rows: PerspectiveRow[];
  explicitCount: number;
  hiddenCount: number;
  framingMode: FramingMode;
  framingSummary: string;
  dialectLabel?: string;
  perspectiveArc: string[];
  hiddenPerspectives: HiddenPerspective[];
  craftInnovations: CraftInnovation[];
}

export type AnalysisEngineMode = 'studio' | 'gemini';

export type GeminiModelId = 'gemini-2.5-flash' | 'gemini-2.5-pro';

export interface SavedTake {
  id: string;
  createdAt: number;
  engine: AnalysisEngineMode;
  analysis: LyricAnalysis;
  perspective: PerspectiveSummary;
}

export interface PresetLyric {
  id: string;
  title: string;
  tag: string;
  lyric: string;
}

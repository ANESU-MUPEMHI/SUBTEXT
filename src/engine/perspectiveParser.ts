import type {
  CellToken,
  CraftInnovation,
  ExtractedWord,
  FramingMode,
  HiddenPerspective,
  PerspectiveRow,
  PerspectiveSummary,
  SubjectColumn,
} from '../types';

const FIRST_SINGULAR_EXPLICIT = new Set([
  'i',
  "i'm",
  "i'll",
  "i'd",
  "i've",
  'me',
  'myself',
]);

const FIRST_PLURAL_EXPLICIT = new Set([
  'we',
  "we're",
  "we'll",
  "we'd",
  "we've",
  'us',
  'ourselves',
]);

const SECOND_PERSON_EXPLICIT = new Set([
  'you',
  "you're",
  "you'll",
  "you'd",
  "you've",
  'yourself',
]);

const THIRD_MALE_EXPLICIT = new Set(['he', "he's", "he'll", "he'd", 'him', 'himself']);
const THIRD_FEMALE_EXPLICIT = new Set(['she', "she's", "she'll", "she'd", 'her', 'herself']);
const THIRD_PLURAL_EXPLICIT = new Set([
  'they',
  "they're",
  "they'll",
  "they'd",
  'them',
  'themselves',
  'someone',
  'nobody',
  'everyone',
]);

const POSSESSIVE_DETERMINERS: Record<
  string,
  {
    key: string;
    roleHint: string;
    observerLabel: string;
    explanation: (noun: string) => string;
  }
> = {
  my: {
    key: 'first',
    roleHint: '(I / Me)',
    observerLabel: 'Speaker (via "My")',
    explanation: (noun) =>
      `The speaker steps into the possessive determiner "My" before "${noun}"—framing the line through personal ownership or observant distance rather than direct confrontation.`,
  },
  our: {
    key: 'first:plural',
    roleHint: '(We / Us)',
    observerLabel: 'Collective "We" (via "Our")',
    explanation: (noun) =>
      `"Our ${noun}" quietly binds multiple perspectives inside shared ownership.`,
  },
  your: {
    key: 'second',
    roleHint: '(You)',
    observerLabel: 'Listener (via "Your")',
    explanation: (noun) =>
      `Attaching "your" to "${noun}" keeps the listener present as an owner/source even while the sentence focuses on a proxy object or person.`,
  },
  his: {
    key: 'third:male',
    roleHint: '(He / Him)',
    observerLabel: 'Unspoken "He" (via "His")',
    explanation: (noun) =>
      `"His ${noun}" anchors the scene to an off-stage male figure who shapes the line through possession rather than direct action.`,
  },
  her: {
    key: 'third:female',
    roleHint: '(She / Her)',
    observerLabel: 'Unspoken "She" (via "Her")',
    explanation: (noun) =>
      `"Her ${noun}" keeps a female figure hovering behind the noun even if she is not the direct subject.`,
  },
  their: {
    key: 'third:plural',
    roleHint: '(They / Them)',
    observerLabel: 'Unspoken "They" (via "Their")',
    explanation: (noun) =>
      `"Their ${noun}" invokes an unseen group or counterpart whose presence lingers in the background.`,
  },
};

const NON_NOUN_FOLLOWERS = new Set([
  'in',
  'on',
  'at',
  'to',
  'for',
  'with',
  'from',
  'into',
  'out',
  'up',
  'down',
  'away',
  'back',
  'here',
  'there',
  'now',
  'then',
  'when',
  'while',
  'because',
  'and',
  'but',
  'or',
  'so',
  'if',
  'that',
  'who',
  'my',
  'your',
  'his',
  'our',
  'their',
  'a',
  'an',
  'the',
  'all',
  'everything',
  'nothing',
  'something',
]);

export interface RelationalNounEntry {
  counterpart: string;
  shortRole: string;
  roleDescription: string;
}

export const RELATIONAL_NOUNS: Record<string, RelationalNounEntry> = {
  bully: {
    counterpart: 'Implied Partner / Target',
    shortRole: '(Implied · "bully")',
    roleDescription:
      'A "bully" cannot exist in a vacuum—it is a relational noun that automatically implies a second person on the receiving end of that dominance or behavior.',
  },
  lover: {
    counterpart: 'Implied Beloved',
    shortRole: '(Implied · "lover")',
    roleDescription:
      '"Lover" inherently invokes an unnamed partner—pulling a second person into the emotional frame even without naming them.',
  },
  stranger: {
    counterpart: 'Implied Observer',
    shortRole: '(Implied · "stranger")',
    roleDescription:
      '"Stranger" is always defined relative to someone else\'s gaze—implying distance between the subject and the person failing (or refusing) to recognize them.',
  },
  enemy: {
    counterpart: 'Implied Adversary',
    shortRole: '(Implied · "enemy")',
    roleDescription:
      '"Enemy" presupposes an opposing side locked in conflict, quietly introducing a rival perspective into the line.',
  },
  rival: {
    counterpart: 'Implied Competitor',
    shortRole: '(Implied · "rival")',
    roleDescription:
      '"Rival" cannot exist solo—it implies another contender competing for the same affection, status, or crown.',
  },
  cheater: {
    counterpart: 'Implied Betrayed Partner',
    shortRole: '(Implied · "cheater")',
    roleDescription:
      '"Cheater" carries two hidden figures at once: the partner being betrayed and the secret third party.',
  },
  liar: {
    counterpart: 'Implied Deceived Listener',
    shortRole: '(Implied · "liar")',
    roleDescription:
      '"Liar" requires an audience being misled—bringing the deceived counterpart into the subtext immediately.',
  },
  thief: {
    counterpart: 'Implied Robbed Victim',
    shortRole: '(Implied · "thief")',
    roleDescription:
      '"Thief" implies someone from whom something precious (time, trust, heart) was taken.',
  },
  heartbreaker: {
    counterpart: 'Implied Brokenhearted',
    shortRole: '(Implied · "heartbreaker")',
    roleDescription:
      '"Heartbreaker" defines identity through its impact on unnamed romantic casualties.',
  },
  killer: {
    counterpart: 'Implied Victim',
    shortRole: '(Implied · "killer")',
    roleDescription:
      '"Killer" is an action-bearing noun that implies a silent recipient of harm or finality.',
  },
  savior: {
    counterpart: 'Implied Rescued One',
    shortRole: '(Implied · "savior")',
    roleDescription:
      '"Savior" implies someone in need of rescue—creating an unspoken hierarchy of rescue and dependence.',
  },
  victim: {
    counterpart: 'Implied Perpetrator',
    shortRole: '(Implied · "victim")',
    roleDescription:
      '"Victim" implicitly casts an unnamed agent who caused the wound.',
  },
  ex: {
    counterpart: 'Implied Former Partner',
    shortRole: '(Implied · "ex")',
    roleDescription:
      '"Ex" defines a person solely by a severed bond with someone else.',
  },
  widow: {
    counterpart: 'Implied Lost Spouse',
    shortRole: '(Implied · "widow")',
    roleDescription:
      '"Widow" carries the absent ghost of a lost partner inside a single noun.',
  },
  master: {
    counterpart: 'Implied Captive / Servant',
    shortRole: '(Implied · "master")',
    roleDescription:
      '"Master" encodes an explicit power hierarchy requiring someone beneath that control.',
  },
  captive: {
    counterpart: 'Implied Captor',
    shortRole: '(Implied · "captive")',
    roleDescription: '"Captive" implies an unseen keeper holding the keys.',
  },
  prisoner: {
    counterpart: 'Implied Jailer',
    shortRole: '(Implied · "prisoner")',
    roleDescription:
      '"Prisoner" implies an unseen authority or love that keeps the subject locked in place.',
  },
  witness: {
    counterpart: 'Implied Actor',
    shortRole: '(Implied · "witness")',
    roleDescription:
      '"Witness" presupposes someone else\'s action being watched from the sidelines.',
  },
  villain: {
    counterpart: 'Implied Wronged Party',
    shortRole: '(Implied · "villain")',
    roleDescription:
      '"Villain" only exists inside someone else\'s moral story—implying the narrator or victim casting that judgment.',
  },
  betrayer: {
    counterpart: 'Implied Betrayed One',
    shortRole: '(Implied · "betrayer")',
    roleDescription: '"Betrayer" implies a broken trust with an unnamed counterpart.',
  },
  muse: {
    counterpart: 'Implied Artist / Admirer',
    shortRole: '(Implied · "muse")',
    roleDescription: '"Muse" implies an observer creating art or devotion around the subject.',
  },
};

const IMPERATIVE_STARTERS = new Set([
  'tell',
  'stay',
  'leave',
  'look',
  'hold',
  'let',
  'come',
  'give',
  'take',
  'show',
  'promise',
  'say',
  'stop',
  'wait',
  'listen',
  'remember',
  'forget',
  'call',
  'walk',
  'run',
  'kiss',
  'touch',
  'save',
  'forgive',
  'emancipate',
  'sing',
]);

const MODAL_WORDS = new Set([
  "won't",
  'wont',
  "can't",
  'cant',
  'cannot',
  "couldn't",
  "wouldn't",
  "shouldn't",
  "mustn't",
  "shan't",
  'will',
  'would',
  'could',
  'should',
  'must',
  'might',
  'may',
  'can',
  "don't",
  'dont',
  "doesn't",
  "didn't",
  'didnt',
  "haven't",
  "hasn't",
  "hadn't",
  "ain't",
  'aint',
]);

const KNOWN_VERBS = new Set([
  'am',
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'being',
  'have',
  'has',
  'had',
  'do',
  'does',
  'did',
  'stay',
  'stayed',
  'leave',
  'left',
  'rob',
  'robbed',
  'sell',
  'sold',
  'take',
  'took',
  'taken',
  'make',
  'made',
  'call',
  'called',
  'go',
  'went',
  'gone',
  'tell',
  'told',
  'remember',
  'remembered',
  'sound',
  'sounds',
  'sounded',
  'stop',
  'stopped',
  'look',
  'looked',
  'ask',
  'asked',
  'disappear',
  'disappeared',
  'give',
  'gave',
  'given',
  'watch',
  'watched',
  'break',
  'broke',
  'broken',
  'hold',
  'held',
  'run',
  'ran',
  'walk',
  'walked',
  'cry',
  'cried',
  'burn',
  'burned',
  'burnt',
  'fall',
  'fell',
  'rise',
  'rose',
  'sing',
  'sang',
  'sung',
  'speak',
  'spoke',
  'love',
  'loved',
  'hate',
  'hated',
  'need',
  'needed',
  'want',
  'wanted',
  'know',
  'knew',
  'feel',
  'felt',
  'see',
  'saw',
  'seen',
  'hear',
  'heard',
  'forget',
  'forgot',
  'forgive',
  'forgave',
  'wait',
  'waited',
  'bleed',
  'bled',
  'breathe',
  'move',
  'moved',
  'dream',
  'dreamed',
  'sleep',
  'slept',
  'wake',
  'woke',
  'fight',
  'fought',
  'hide',
  'hid',
  'find',
  'found',
  'lose',
  'lost',
  'keep',
  'kept',
  'save',
  'saved',
  'kill',
  'killed',
  'steal',
  'stole',
  'say',
  'said',
  'come',
  'came',
  'let',
  'show',
  'showed',
  'promise',
  'promised',
  'listen',
  'touch',
  'kiss',
  'stand',
  'stood',
  'live',
  'lived',
  'die',
  'died',
  'try',
  'tried',
  'push',
  'pushed',
  'pull',
  'pulled',
  'emancipate',
  'free',
]);

// Words that become innovative active verbs through zero-derivation / conversion when preceded by a subject pronoun
const CONVERSION_VERBS = new Set(['forward', 'ghost', 'shadow', 'mirror', 'silence', 'anchor']);

// Transitive verbs where a following bare "I" signals Iyaric / Patois Subject-Object Inversion
const IYARIC_TRANSITIVE_VERBS = new Set([
  'rob',
  'robbed',
  'sold',
  'sell',
  'took',
  'take',
  'tell',
  'told',
  'hold',
  'held',
  'leave',
  'left',
  'show',
  'hear',
  'heard',
  'see',
  'saw',
  'save',
  'saved',
  'kill',
  'killed',
  'love',
  'loved',
  'call',
  'called',
  'watch',
  'watched',
  'give',
  'gave',
  'bless',
  'free',
  'lead',
]);

const STOPWORDS_NOT_NOUNS = new Set([
  'a',
  'an',
  'the',
  'and',
  'or',
  'but',
  'so',
  'yet',
  'for',
  'nor',
  'in',
  'on',
  'at',
  'to',
  'from',
  'by',
  'with',
  'of',
  'into',
  'onto',
  'out',
  'up',
  'down',
  'over',
  'under',
  'after',
  'before',
  'while',
  'when',
  'where',
  'why',
  'how',
  'what',
  'who',
  'which',
  'that',
  'this',
  'these',
  'those',
  'here',
  'there',
  'now',
  'then',
  'still',
  'never',
  'ever',
  'always',
  'just',
  'only',
  'very',
  'too',
  'yes',
  'no',
  'not',
  'all',
  'some',
  'any',
  'every',
  'each',
  'if',
  'unless',
  'as',
  'than',
  'like',
  'about',
  'through',
  'between',
  'strong',
  'old',
  'new',
  'good',
  'bad',
  'cold',
  'warm',
  'long',
  'short',
  'deep',
  'high',
  'low',
  'fast',
  'slow',
  'true',
  'false',
  'alone',
  'gone',
  'ready',
  'bottomless',
  'triumphantly',
  'quietly',
  'slowly',
  'quickly',
  'softly',
  'hardly',
  'barely',
  'really',
  'truly',
  'i',
  "i'm",
  "i'll",
  "i'd",
  "i've",
  'me',
  'my',
  'mine',
  'myself',
  'we',
  "we're",
  "we'll",
  "we'd",
  "we've",
  'us',
  'our',
  'ours',
  'you',
  "you're",
  "you'll",
  "you'd",
  "you've",
  'your',
  'yours',
  'yourself',
  'he',
  "he's",
  "he'll",
  "he'd",
  'him',
  'his',
  'himself',
  'she',
  "she's",
  "she'll",
  "she'd",
  'her',
  'hers',
  'herself',
  'they',
  "they're",
  "they'll",
  "they'd",
  'them',
  'their',
  'theirs',
  'it',
  "it's",
  'its',
]);

// Compound poetic noun phrases to preserve intact in the Nouns column
const COMPOUND_NOUN_PAIRS: Array<[string, string]> = [
  ['old', 'pirates'],
  ['merchant', 'ships'],
  ['bottomless', 'pit'],
  ['bedroom', 'bully'],
  ['mental', 'slavery'],
  ['atomic', 'energy'],
];

const MODAL_REGEX =
  /\b(won't|wont|can't|cant|couldn't|wouldn't|shouldn't|mustn't|shan't|will|would|could|should|must|might|may|can|don't|dont|doesn't|didn't|didnt|haven't|hasn't|hadn't|never|still)\b/i;

const PIVOT_TRIGGER_REGEX =
  /^(but|yet|still|though|although|however|instead|until|now|then|so)\b|\b(yes),/i;

function detectLinePivot(line: string): string | undefined {
  const m = line.trim().match(PIVOT_TRIGGER_REGEX);
  if (!m) return undefined;
  return (m[1] || m[2] || '').replace(/,$/, '');
}

function cleanToken(raw: string): string {
  return raw.replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, '');
}

function isRelationalWord(word: string): RelationalNounEntry | null {
  const clean = word.toLowerCase();
  if (RELATIONAL_NOUNS[clean]) return RELATIONAL_NOUNS[clean];
  if (clean.endsWith('ies')) {
    const s = `${clean.slice(0, -3)}y`;
    if (RELATIONAL_NOUNS[s]) return RELATIONAL_NOUNS[s];
  } else if (clean.endsWith('s') && clean.length > 3) {
    const s = clean.slice(0, -1);
    if (RELATIONAL_NOUNS[s]) return RELATIONAL_NOUNS[s];
  }
  return null;
}

export function extractVerbsAndNouns(text: string): {
  verbs: ExtractedWord[];
  nouns: ExtractedWord[];
} {
  const rawTokens = text.split(/\s+/).filter(Boolean);
  const verbs: ExtractedWord[] = [];
  const nouns: ExtractedWord[] = [];
  const seenVerbs = new Set<string>();
  const seenNouns = new Set<string>();

  const pushVerb = (v: string, tag?: string) => {
    const key = v.toLowerCase();
    if (!seenVerbs.has(key)) {
      seenVerbs.add(key);
      verbs.push({ text: v, tag });
    }
  };

  const pushNoun = (n: string, tag?: string) => {
    const key = n.toLowerCase();
    if (!seenNouns.has(key)) {
      seenNouns.add(key);
      nouns.push({ text: n, tag });
    }
  };

  for (let i = 0; i < rawTokens.length; i++) {
    const clean = cleanToken(rawTokens[i]);
    if (!clean) continue;
    const lower = clean.toLowerCase();
    const prevClean = i > 0 ? cleanToken(rawTokens[i - 1]).toLowerCase() : '';
    const nextClean = i + 1 < rawTokens.length ? cleanToken(rawTokens[i + 1]) : '';
    const nextLower = nextClean.toLowerCase();

    // 1. Passive voice pair ("was made", "were sold", "is broken")
    if (
      (lower === 'was' || lower === 'were' || lower === 'is' || lower === 'are' || lower === 'been') &&
      (nextLower === 'made' ||
        nextLower === 'taken' ||
        nextLower === 'sold' ||
        nextLower === 'broken' ||
        nextLower === 'left' ||
        nextLower === 'told' ||
        nextLower === 'given' ||
        (nextLower.endsWith('ed') && nextLower.length > 4))
    ) {
      pushVerb(`${clean} ${nextClean}`, 'PASSIVE');
      i += 1;
      continue;
    }

    // 2. Functional shift / Zero-derivation verb ("We forward", "you ghost")
    if (
      CONVERSION_VERBS.has(lower) &&
      (FIRST_SINGULAR_EXPLICIT.has(prevClean) ||
        FIRST_PLURAL_EXPLICIT.has(prevClean) ||
        SECOND_PERSON_EXPLICIT.has(prevClean) ||
        THIRD_MALE_EXPLICIT.has(prevClean) ||
        THIRD_FEMALE_EXPLICIT.has(prevClean) ||
        THIRD_PLURAL_EXPLICIT.has(prevClean))
    ) {
      pushVerb(clean, 'CONVERSION');
      continue;
    }

    // 3. Modals & Auxiliaries
    if (MODAL_WORDS.has(lower)) {
      pushVerb(clean, 'MODAL');
      continue;
    }

    // 4. Known Verbs (skip "dark" or "voice" etc.; handle regular -ed/-ing heuristically)
    if (KNOWN_VERBS.has(lower)) {
      // Avoid treating "lights" (plural noun after "the") as a verb
      if (lower === 'sounds' && prevClean === 'voice') {
        pushVerb(clean);
        continue;
      }
      pushVerb(clean);
      continue;
    }

    if (
      lower.length > 4 &&
      (lower.endsWith('ed') || lower.endsWith('ing')) &&
      !STOPWORDS_NOT_NOUNS.has(lower) &&
      prevClean !== 'the' &&
      prevClean !== 'a' &&
      prevClean !== 'an'
    ) {
      pushVerb(clean);
      continue;
    }

    // 5. Compound Nouns (e.g. "merchant ships", "bottomless pit", "bedroom bully")
    const compound = COMPOUND_NOUN_PAIRS.find(([a, b]) => a === lower && b === nextLower);
    if (compound) {
      const rel = isRelationalWord(nextClean);
      pushNoun(`${clean} ${nextClean}`, rel ? 'RELATIONAL' : undefined);
      i += 1;
      continue;
    }

    // 6. Relational & Concrete Nouns
    const rel = isRelationalWord(clean);
    if (rel) {
      pushNoun(clean, 'RELATIONAL');
      continue;
    }

    if (
      !STOPWORDS_NOT_NOUNS.has(lower) &&
      !CONVERSION_VERBS.has(lower) &&
      /^[a-zA-Z][a-zA-Z'-]*$/.test(clean) &&
      !lower.endsWith('ly') &&
      clean.length >= 2
    ) {
      pushNoun(clean);
    }
  }

  return { verbs, nouns };
}

interface ExplicitPronounInfo {
  key: string;
  roleHint: string;
  clean: string;
  attachedModal?: string;
}

function classifyExplicitPronoun(rawToken: string, nextToken?: string): ExplicitPronounInfo | null {
  const clean = cleanToken(rawToken);
  const lower = clean.toLowerCase();
  if (!lower) return null;

  if (lower === 'her') {
    const nextClean = nextToken ? cleanToken(nextToken).toLowerCase() : '';
    const isObjectUse = !nextClean || NON_NOUN_FOLLOWERS.has(nextClean);
    if (!isObjectUse) return null;
  }

  const contractionMap: Record<
    string,
    { pronoun: string; modal: string; key: string; roleHint: string }
  > = {
    "i'll": { pronoun: 'I', modal: 'will', key: 'first', roleHint: '(I / Me)' },
    "i'd": { pronoun: 'I', modal: 'would', key: 'first', roleHint: '(I / Me)' },
    "i've": { pronoun: 'I', modal: 'have', key: 'first', roleHint: '(I / Me)' },
    "i'm": { pronoun: 'I', modal: 'am', key: 'first', roleHint: '(I / Me)' },
    "you'll": { pronoun: 'you', modal: 'will', key: 'second', roleHint: '(You)' },
    "you'd": { pronoun: 'you', modal: 'would', key: 'second', roleHint: '(You)' },
    "you've": { pronoun: 'you', modal: 'have', key: 'second', roleHint: '(You)' },
    "you're": { pronoun: 'you', modal: 'are', key: 'second', roleHint: '(You)' },
    "we'll": { pronoun: 'we', modal: 'will', key: 'first:plural', roleHint: '(We · Collective)' },
    "we'd": { pronoun: 'we', modal: 'would', key: 'first:plural', roleHint: '(We · Collective)' },
    "he'll": { pronoun: 'he', modal: 'will', key: 'third:male', roleHint: '(He / Him)' },
    "he's": { pronoun: 'he', modal: 'is', key: 'third:male', roleHint: '(He / Him)' },
    "she'll": { pronoun: 'she', modal: 'will', key: 'third:female', roleHint: '(She / Her)' },
    "she's": { pronoun: 'she', modal: 'is', key: 'third:female', roleHint: '(She / Her)' },
    "they'll": { pronoun: 'they', modal: 'will', key: 'third:plural', roleHint: '(They / Them)' },
    "they're": { pronoun: 'they', modal: 'are', key: 'third:plural', roleHint: '(They / Them)' },
  };

  if (contractionMap[lower]) {
    const c = contractionMap[lower];
    return { key: c.key, roleHint: c.roleHint, clean: c.pronoun, attachedModal: c.modal };
  }

  if (FIRST_SINGULAR_EXPLICIT.has(lower)) {
    return { key: 'first', roleHint: '(I / Me)', clean };
  }
  if (FIRST_PLURAL_EXPLICIT.has(lower)) {
    return { key: 'first:plural', roleHint: '(We · Collective)', clean };
  }
  if (SECOND_PERSON_EXPLICIT.has(lower)) {
    return { key: 'second', roleHint: '(You)', clean };
  }
  if (THIRD_MALE_EXPLICIT.has(lower)) {
    return { key: 'third:male', roleHint: '(He / Him)', clean };
  }
  if (THIRD_FEMALE_EXPLICIT.has(lower)) {
    return { key: 'third:female', roleHint: '(She / Her)', clean };
  }
  if (THIRD_PLURAL_EXPLICIT.has(lower)) {
    return { key: 'third:plural', roleHint: '(They / Them)', clean };
  }
  return null;
}

function isPossessiveDeterminer(rawToken: string, nextToken?: string): boolean {
  const lower = cleanToken(rawToken).toLowerCase();
  if (!POSSESSIVE_DETERMINERS[lower]) return false;
  if (!nextToken) return false;
  const nextClean = cleanToken(nextToken).toLowerCase();
  if (!nextClean || !/^[a-z]/.test(nextClean)) return false;
  if (lower === 'her' && NON_NOUN_FOLLOWERS.has(nextClean)) return false;
  return true;
}

function findRelationalNoun(tokens: string[]): { word: string; entry: RelationalNounEntry } | null {
  for (const tok of tokens) {
    const clean = cleanToken(tok);
    const entry = isRelationalWord(clean);
    if (entry) return { word: clean, entry };
  }
  return null;
}

export function recalculateColumnStats(
  columns: SubjectColumn[],
  rows: PerspectiveRow[]
): SubjectColumn[] {
  const counts = new Map<string, number>();
  columns.forEach((c) => counts.set(c.id, 0));

  for (const row of rows) {
    for (const col of columns) {
      if (row.cells[col.id]?.text.trim()) {
        counts.set(col.id, (counts.get(col.id) ?? 0) + 1);
      }
    }
  }

  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);

  return columns.map((col, idx) => {
    const anchorCount = counts.get(col.id) ?? 0;
    const percentage =
      total > 0 ? Math.round((anchorCount / total) * 100) : Math.round(100 / Math.max(columns.length, 1));
    return {
      ...col,
      index: idx + 1,
      shortLabel: `Subject ${idx + 1}`,
      anchorCount,
      percentage,
    };
  });
}

function detectCraftInnovations(lyric: string): {
  innovations: CraftInnovation[];
  dialectLabel?: string;
  perspectiveArc: string[];
  iyaricMatches: string[];
} {
  const innovations: CraftInnovation[] = [];
  const iyaricMatches: string[] = [];
  let dialectLabel: string | undefined;

  // 1. Iyaric / Jamaican Patois Subject-Object Pronoun Inversion ("rob I", "sold I", "took I")
  const tokens = lyric.split(/\s+/).map(cleanToken).filter(Boolean);
  for (let i = 1; i < tokens.length; i++) {
    const prev = tokens[i - 1].toLowerCase();
    const curr = tokens[i];
    if (curr === 'I' && IYARIC_TRANSITIVE_VERBS.has(prev)) {
      const phrase = `${tokens[i - 1]} I`;
      if (!iyaricMatches.includes(phrase)) iyaricMatches.push(phrase);
    }
  }

  if (iyaricMatches.length > 0) {
    dialectLabel = 'Jamaican Patois / Iyaric ("I-and-I" Consciousness)';
    innovations.push({
      id: 'craft-iyaric',
      category: 'dialect_inversion',
      badge: 'IYARIC INVERSION',
      trigger: iyaricMatches.map((m) => `"${m}"`).join(', '),
      explanation:
        'Uses the subject pronoun "I" in grammatical object positions instead of "me"—refusing to be reduced to a passive object of oppression and preserving spiritual dignity and agency.',
    });
  }

  // 2. Functional Shift / Zero-Derivation ("We forward")
  const conversionRegex = /\b(I|we|you|they|he|she)\s+(forward|ghost|shadow|mirror|silence|anchor)\b/gi;
  const convMatch = conversionRegex.exec(lyric);
  if (convMatch) {
    innovations.push({
      id: 'craft-conversion',
      category: 'verb_conversion',
      badge: 'ZERO-DERIVATION VERB',
      trigger: `"${convMatch[0]}"`,
      explanation: `Converts "${convMatch[2]}" directly from a direction/noun into a self-propelled active verb—dropping helper verbs ("move forward") so momentum feels unstoppable and direct.`,
    });
  }

  // 3. Passive Agency Transfer ("was made strong / By the hand of the Almighty")
  const passiveByMatch = lyric.match(/\b(was|were)\s+(made|given|lifted|saved|chosen)\b[\s\S]{0,45}\bby\s+([^,\n.]+)/i);
  if (passiveByMatch) {
    innovations.push({
      id: 'craft-passive',
      category: 'passive_transfer',
      badge: 'PASSIVE EMPOWERMENT',
      trigger: `"${passiveByMatch[1]} ${passiveByMatch[2]} ... by ${passiveByMatch[3].trim()}"`,
      explanation:
        'Uses passive voice strategically to transfer grammatical agency from earthly oppressors to a higher external or spiritual source.',
    });
  }

  // 4. AAVE / Poetic Habitual Aspect ("he be working", "they be talking") or Double Negation ("ain't never")
  const habitualMatch = lyric.match(/\b(i|you|he|she|we|they)\s+be\s+(\w+ing)\b/i);
  if (habitualMatch) {
    dialectLabel = dialectLabel ?? 'AAVE / Vernacular Aspect';
    innovations.push({
      id: 'craft-habitual',
      category: 'aave_aspect',
      badge: 'HABITUAL "BE"',
      trigger: `"${habitualMatch[0]}"`,
      explanation:
        'Habitual "be" expresses a recurring, defining pattern rather than a one-time present action—an aspect nuance Standard English cannot convey in a single word.',
    });
  }

  const doubleNegMatch = lyric.match(/\b(ain't|don't|can't|won't)\s+(never|no|nothing|nobody)\b/i);
  if (doubleNegMatch) {
    dialectLabel = dialectLabel ?? 'Vernacular / Emphatic Negation';
    innovations.push({
      id: 'craft-doubleneg',
      category: 'aave_aspect',
      badge: 'NEGATIVE CONCORD',
      trigger: `"${doubleNegMatch[0]}"`,
      explanation:
        'Intentional negative concord amplifies emotional certainty—doubling the negation to make refusal or defiance airtight rather than canceling it out.',
    });
  }

  // 5. Collective Expansion Arc ("I" -> "My ..." -> "We")
  const perspectiveArc: string[] = [];
  const hasI = /\bI\b/.test(lyric);
  const myNounMatch = lyric.match(/\bmy\s+([a-z]+)/i);
  const hasWe = /\bwe\b/i.test(lyric);

  if (hasI && myNounMatch && hasWe) {
    perspectiveArc.push('I (Individual Struggle)');
    perspectiveArc.push(`My ${myNounMatch[1]} (Personal Strength)`);
    perspectiveArc.push('We (Collective Movement)');
    innovations.push({
      id: 'craft-arc',
      category: 'collective_arc',
      badge: 'COLLECTIVE EXPANSION',
      trigger: `I → My ${myNounMatch[1]} → We`,
      explanation:
        'The narrator systematically zooms out from isolated individual endurance ("I") to embodied strength ("My") to generational solidarity ("We")—inviting the listener inside the collective subject.',
    });
  }

  return { innovations, dialectLabel, perspectiveArc, iyaricMatches };
}

/**
 * Dynamically builds an N-column Lyrical Matrix with:
 *   [ Clause / Lyric Line | Verbs (Action) | Nouns | Subject 1 | Subject 2 | Subject 3 ... ]
 * Supports:
 *   - Clause-level breakdown for 1–2 line hooks (exact sketch fidelity)
 *   - Score-style line-by-line breakdown for 3+ line verses (like Redemption Song)
 *   - Iyaric / Dialect rule-breaking detection & Hidden / Implied perspectives
 */
export function buildPerspectiveLedger(lyric: string): PerspectiveSummary {
  const lines = lyric
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const defaultCols: SubjectColumn[] = [
    {
      id: 'sub-1',
      index: 1,
      key: 'second',
      shortLabel: 'Subject 1',
      roleHint: '(You)',
      colorIndex: 0,
      anchorCount: 0,
      percentage: 50,
    },
    {
      id: 'sub-2',
      index: 2,
      key: 'first',
      shortLabel: 'Subject 2',
      roleHint: '(I / Me)',
      colorIndex: 1,
      anchorCount: 0,
      percentage: 50,
    },
  ];

  if (lines.length === 0) {
    return {
      columns: defaultCols,
      rows: [],
      explicitCount: 0,
      hiddenCount: 0,
      framingMode: 'Internal Monologue',
      framingSummary: 'Enter a lyric line or verse to inspect verbs, nouns, and perspectives.',
      perspectiveArc: [],
      hiddenPerspectives: [],
      craftInnovations: [],
    };
  }

  const { innovations, dialectLabel, perspectiveArc, iyaricMatches } = detectCraftInnovations(lyric);
  const hasIyaric = iyaricMatches.length > 0;

  const columns: SubjectColumn[] = [];
  const colByKey = new Map<string, SubjectColumn>();

  const ensureColumn = (key: string, roleHint: string): SubjectColumn => {
    const existing = colByKey.get(key);
    if (existing) return existing;
    const idx = columns.length + 1;
    const col: SubjectColumn = {
      id: `sub-${idx}`,
      index: idx,
      key,
      shortLabel: `Subject ${idx}`,
      roleHint,
      colorIndex: (idx - 1) % 6,
      anchorCount: 0,
      percentage: 0,
    };
    columns.push(col);
    colByKey.set(key, col);
    return col;
  };

  const hiddenPerspectives: HiddenPerspective[] = [];
  const seenHiddenKeys = new Set<string>();
  const addHidden = (hp: Omit<HiddenPerspective, 'id'>) => {
    const key = `${hp.kind}:${hp.trigger.toLowerCase()}`;
    if (!seenHiddenKeys.has(key)) {
      seenHiddenKeys.add(key);
      hiddenPerspectives.push({ id: `hp-${hiddenPerspectives.length}`, ...hp });
    }
  };

  let hasLeadingPossessiveSubject = false;
  const rows: PerspectiveRow[] = [];
  let rowCounter = 0;

  // =========================================================================
  // MODE A: MULTI-LINE VERSE SCORE (3+ lines, e.g. Bob Marley's Redemption Song)
  // =========================================================================
  if (lines.length >= 3) {
    lines.forEach((line, lineIndex) => {
      const tokens = line.split(/\s+/);
      const { verbs, nouns } = extractVerbsAndNouns(line);
      const cells: Record<string, CellToken | undefined> = {};
      const relMatch = findRelationalNoun(tokens);

      // Detect named third-person external force phrases like "Old pirates" or "the Almighty"
      const piratesMatch = line.match(/\b(Old pirates|pirates)\b/i);
      const almightyMatch = line.match(/\b(the Almighty|Almighty|God|Lord)\b/i);

      if (piratesMatch) {
        const col = ensureColumn('third:plural', '("Old pirates" / they)');
        cells[col.id] = { text: piratesMatch[1], kind: 'explicit' };
      }

      if (almightyMatch) {
        const col = ensureColumn('third:almighty', '(The Almighty)');
        cells[col.id] = { text: almightyMatch[1], kind: 'explicit' };
      }

      for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        const nextToken = tokens[i + 1];
        const clean = cleanToken(token);
        const lower = clean.toLowerCase();
        const prevClean = i > 0 ? cleanToken(tokens[i - 1]).toLowerCase() : '';

        // Check possessive determiners ("my hand")
        if (isPossessiveDeterminer(token, nextToken)) {
          const possInfo = POSSESSIVE_DETERMINERS[lower];
          const nextWord = cleanToken(nextToken);
          const col = ensureColumn(
            possInfo.key,
            hasIyaric && possInfo.key === 'first' ? '("I" · Iyaric)' : possInfo.roleHint
          );
          if (!cells[col.id]) {
            cells[col.id] = { text: `${clean} ${nextWord}`, kind: 'possessive' };
          }
          addHidden({
            trigger: `${clean} ${nextWord}`,
            kind: 'possessive_observer',
            inferredSubject: possInfo.observerLabel,
            explanation: possInfo.explanation(nextWord),
          });
          continue;
        }

        const info = classifyExplicitPronoun(token, nextToken);
        if (info) {
          const isIyaricObjectI = clean === 'I' && IYARIC_TRANSITIVE_VERBS.has(prevClean);
          const roleHint =
            info.key === 'first' && hasIyaric
              ? '("I" · Iyaric)'
              : info.key === 'third:plural' && piratesMatch
                ? '("Old pirates" / they)'
                : info.roleHint;

          const col = ensureColumn(info.key, roleHint);

          if (isIyaricObjectI) {
            cells[col.id] = { text: 'I', kind: 'inverted', note: 'SUBJ-IN-OBJ' };
          } else if (!cells[col.id]) {
            cells[col.id] = { text: info.clean, kind: 'explicit' };
          } else if (cells[col.id]?.text.toLowerCase() !== info.clean.toLowerCase()) {
            // Combine co-referent agent on same line (e.g. "Old pirates / they")
            cells[col.id] = {
              text: `${cells[col.id]!.text} / ${info.clean}`,
              kind: 'explicit',
            };
          }
        }
      }

      if (relMatch) {
        const impliedCol = ensureColumn(
          `implied:${relMatch.word.toLowerCase()}`,
          relMatch.entry.shortRole
        );
        addHidden({
          trigger: relMatch.word,
          kind: 'relational_noun',
          inferredSubject: relMatch.entry.counterpart,
          explanation: relMatch.entry.roleDescription,
        });
        cells[impliedCol.id] = { text: relMatch.entry.counterpart, kind: 'implied' };
      }

      rows.push({
        id: `row-${rowCounter++}`,
        phrase: line,
        verbs,
        nouns,
        cells,
        modalWord: line.match(MODAL_REGEX)?.[0],
        relationalNoun: relMatch?.word,
        pivotWord: detectLinePivot(line),
        lineIndex,
      });
    });
  } else {
    // =========================================================================
    // MODE B: CLAUSE-LEVEL BREAKDOWN (1–2 lines, exact sketch fidelity + Verbs/Nouns)
    // =========================================================================
    lines.forEach((line, lineIndex) => {
      const tokens = line.split(/\s+/);
      let buffer: string[] = [];
      let producedForLine = false;

      const firstWord = cleanToken(tokens[0] ?? '').toLowerCase();
      if (IMPERATIVE_STARTERS.has(firstWord)) {
        addHidden({
          trigger: cleanToken(tokens[0]),
          kind: 'implied_imperative',
          inferredSubject: 'Implied "You" (Commanded)',
          explanation: `Starting with the imperative verb "${cleanToken(
            tokens[0]
          )}" omits the grammatical subject—silently targeting "you" as the one expected to act.`,
        });
      }

      for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        const nextToken = tokens[i + 1];
        const clean = cleanToken(token);
        const lower = clean.toLowerCase();

        // Case A: Leading possessive noun phrase ("My daddy was a bedroom bully")
        if (i === 0 && isPossessiveDeterminer(token, nextToken)) {
          hasLeadingPossessiveSubject = true;
          const possInfo = POSSESSIVE_DETERMINERS[lower];
          const nounWord = cleanToken(nextToken);
          const subjectPhrase = `${clean} ${nounWord}`;

          const subjectCol = ensureColumn(`third:noun:${nounWord.toLowerCase()}`, `("${subjectPhrase}")`);
          const observerCol = ensureColumn(possInfo.key, `(Observer · "${clean}")`);

          addHidden({
            trigger: subjectPhrase,
            kind: 'possessive_observer',
            inferredSubject: possInfo.observerLabel,
            explanation: possInfo.explanation(nounWord),
          });

          const restTokens = tokens.slice(i + 2);
          const relMatch = findRelationalNoun(restTokens);

          if (relMatch) {
            const impliedCol = ensureColumn(
              `implied:${relMatch.word.toLowerCase()}`,
              relMatch.entry.shortRole
            );
            addHidden({
              trigger: relMatch.word,
              kind: 'relational_noun',
              inferredSubject: relMatch.entry.counterpart,
              explanation: relMatch.entry.roleDescription,
            });

            const relIdx = restTokens.findIndex(
              (t) => cleanToken(t).toLowerCase() === relMatch.word.toLowerCase()
            );
            const modifierStart = Math.max(0, relIdx - 1);
            const beforeRel = restTokens.slice(0, modifierStart).join(' ').trim();
            const relPhrase = restTokens.slice(modifierStart).join(' ').replace(/[?.,!]+$/, '').trim();

            const row1Extracted = extractVerbsAndNouns(`${subjectPhrase} ${beforeRel}`);
            const row2Extracted = extractVerbsAndNouns(relPhrase);

            rows.push({
              id: `row-${rowCounter++}`,
              phrase: beforeRel || '—',
              verbs: row1Extracted.verbs,
              nouns: row1Extracted.nouns,
              cells: {
                [subjectCol.id]: { text: subjectPhrase, kind: 'explicit' },
                [observerCol.id]: { text: `${clean} (Observer)`, kind: 'possessive' },
              },
              modalWord: beforeRel.match(MODAL_REGEX)?.[0],
              lineIndex,
            });

            rows.push({
              id: `row-${rowCounter++}`,
              phrase: relPhrase,
              verbs: row2Extracted.verbs,
              nouns: row2Extracted.nouns,
              cells: {
                [impliedCol.id]: { text: relMatch.entry.counterpart, kind: 'implied' },
              },
              relationalNoun: relMatch.word,
              lineIndex,
            });

            producedForLine = true;
            buffer = [];
            break;
          } else {
            const lookahead: string[] = [];
            let j = i + 2;
            while (
              j < tokens.length &&
              !classifyExplicitPronoun(tokens[j], tokens[j + 1]) &&
              !isPossessiveDeterminer(tokens[j], tokens[j + 1])
            ) {
              lookahead.push(tokens[j]);
              j++;
            }
            const stem = lookahead.join(' ').replace(/[?.,!]+$/, '').trim();
            const extracted = extractVerbsAndNouns(`${subjectPhrase} ${stem}`);
            rows.push({
              id: `row-${rowCounter++}`,
              phrase: stem || '—',
              verbs: extracted.verbs,
              nouns: extracted.nouns,
              cells: {
                [subjectCol.id]: { text: subjectPhrase, kind: 'explicit' },
                [observerCol.id]: { text: `${clean} (Observer)`, kind: 'possessive' },
              },
              modalWord: stem.match(MODAL_REGEX)?.[0],
              lineIndex,
            });
            producedForLine = true;
            i = j - 1;
            buffer = [];
            continue;
          }
        }

        // Case B: Mid-sentence possessive determiner
        if (i > 0 && isPossessiveDeterminer(token, nextToken)) {
          const possInfo = POSSESSIVE_DETERMINERS[lower];
          const nextWord = cleanToken(nextToken);
          const phraseText = [...buffer, `${clean} ${nextWord}`]
            .join(' ')
            .replace(/[?.,!]+$/, '')
            .trim();
          const col = ensureColumn(possInfo.key, possInfo.roleHint);

          addHidden({
            trigger: `${clean} ${nextWord}`,
            kind: 'possessive_observer',
            inferredSubject: possInfo.observerLabel,
            explanation: possInfo.explanation(nextWord),
          });

          const relInPhrase = findRelationalNoun([nextWord]);
          const cells: Record<string, CellToken | undefined> = {
            [col.id]: { text: `${clean} (Possessive)`, kind: 'possessive' },
          };

          if (relInPhrase) {
            const impliedCol = ensureColumn(
              `implied:${relInPhrase.word.toLowerCase()}`,
              relInPhrase.entry.shortRole
            );
            addHidden({
              trigger: relInPhrase.word,
              kind: 'relational_noun',
              inferredSubject: relInPhrase.entry.counterpart,
              explanation: relInPhrase.entry.roleDescription,
            });
            cells[impliedCol.id] = { text: relInPhrase.entry.counterpart, kind: 'implied' };
          }

          const extracted = extractVerbsAndNouns(phraseText);
          rows.push({
            id: `row-${rowCounter++}`,
            phrase: phraseText,
            verbs: extracted.verbs,
            nouns: extracted.nouns,
            cells,
            modalWord: phraseText.match(MODAL_REGEX)?.[0],
            relationalNoun: relInPhrase?.word,
            lineIndex,
          });
          producedForLine = true;
          i += 1;
          buffer = [];
          continue;
        }

        // Case C: Explicit pronoun
        const info = classifyExplicitPronoun(token, nextToken);
        if (info) {
          const phraseText = buffer.join(' ').trim();
          const modalMatch = phraseText.match(MODAL_REGEX)?.[0] ?? info.attachedModal;
          const prevWord = buffer.length > 0 ? cleanToken(buffer[buffer.length - 1]).toLowerCase() : '';
          const isIyaricObjectI = info.clean === 'I' && IYARIC_TRANSITIVE_VERBS.has(prevWord);

          const col = ensureColumn(
            info.key,
            info.key === 'first' && hasIyaric ? '("I" · Iyaric)' : info.roleHint
          );

          if (!phraseText && i < tokens.length - 1) {
            const lookahead: string[] = [];
            if (info.attachedModal) lookahead.push(info.attachedModal);
            let j = i + 1;
            while (
              j < tokens.length &&
              !classifyExplicitPronoun(tokens[j], tokens[j + 1]) &&
              !isPossessiveDeterminer(tokens[j], tokens[j + 1])
            ) {
              lookahead.push(tokens[j]);
              j++;
            }

            const stem = lookahead.join(' ').replace(/[?.,!]+$/, '').trim();
            const stemModal = stem.match(MODAL_REGEX)?.[0] ?? info.attachedModal;
            const relInStem = findRelationalNoun(lookahead);
            const cells: Record<string, CellToken | undefined> = {
              [col.id]: { text: info.clean, kind: 'explicit' },
            };

            const nextPronoun =
              j < tokens.length ? classifyExplicitPronoun(tokens[j], tokens[j + 1]) : null;
            if (
              nextPronoun &&
              nextPronoun.key !== info.key &&
              lookahead.length > 0 &&
              lookahead.length <= 3 &&
              !relInStem
            ) {
              const objCol = ensureColumn(nextPronoun.key, nextPronoun.roleHint);
              const lastStemWord = cleanToken(lookahead[lookahead.length - 1]).toLowerCase();
              const isObjIyaric =
                nextPronoun.clean === 'I' && IYARIC_TRANSITIVE_VERBS.has(lastStemWord);
              cells[objCol.id] = isObjIyaric
                ? { text: 'I', kind: 'inverted', note: 'SUBJ-IN-OBJ' }
                : { text: nextPronoun.clean, kind: 'explicit' };
              j += 1;
            }

            if (relInStem) {
              const impliedCol = ensureColumn(
                `implied:${relInStem.word.toLowerCase()}`,
                relInStem.entry.shortRole
              );
              addHidden({
                trigger: relInStem.word,
                kind: 'relational_noun',
                inferredSubject: relInStem.entry.counterpart,
                explanation: relInStem.entry.roleDescription,
              });
              cells[impliedCol.id] = { text: relInStem.entry.counterpart, kind: 'implied' };
            }

            const extracted = extractVerbsAndNouns(`${info.clean} ${stem}`);
            rows.push({
              id: `row-${rowCounter++}`,
              phrase: stem || '—',
              verbs: extracted.verbs,
              nouns: extracted.nouns,
              cells,
              modalWord: stemModal,
              relationalNoun: relInStem?.word,
              lineIndex,
            });
            producedForLine = true;
            i = j - 1;
            buffer = [];
            continue;
          }

          const displayPhrase = info.attachedModal
            ? [phraseText, info.attachedModal].filter(Boolean).join(' ')
            : phraseText;

          const isImperativeLead =
            !producedForLine &&
            buffer.length === 1 &&
            IMPERATIVE_STARTERS.has(cleanToken(buffer[0]).toLowerCase());

          const cells: Record<string, CellToken | undefined> = {
            [col.id]: isIyaricObjectI
              ? { text: 'I', kind: 'inverted', note: 'SUBJ-IN-OBJ' }
              : { text: info.clean, kind: 'explicit' },
          };

          if (isImperativeLead && info.key !== 'second') {
            const impCol = ensureColumn('second', '(You)');
            cells[impCol.id] = { text: 'you (Implied)', kind: 'implied' };
          }

          const extracted = extractVerbsAndNouns(displayPhrase);
          rows.push({
            id: `row-${rowCounter++}`,
            phrase: displayPhrase || '—',
            verbs: extracted.verbs,
            nouns: extracted.nouns,
            cells,
            modalWord: modalMatch,
            lineIndex,
          });
          producedForLine = true;
          buffer = [];
        } else {
          buffer.push(token);
        }
      }

      const trailing = buffer.join(' ').replace(/^[.,;]+/, '').trim();
      if (trailing) {
        if (/[a-zA-Z0-9]/.test(trailing)) {
          const trailingTokens = trailing.split(/\s+/);
          const relInTrailing = findRelationalNoun(trailingTokens);
          const cells: Record<string, CellToken | undefined> = {};

          if (relInTrailing) {
            const impliedCol = ensureColumn(
              `implied:${relInTrailing.word.toLowerCase()}`,
              relInTrailing.entry.shortRole
            );
            addHidden({
              trigger: relInTrailing.word,
              kind: 'relational_noun',
              inferredSubject: relInTrailing.entry.counterpart,
              explanation: relInTrailing.entry.roleDescription,
            });
            cells[impliedCol.id] = { text: relInTrailing.entry.counterpart, kind: 'implied' };
          }

          const extracted = extractVerbsAndNouns(trailing);
          rows.push({
            id: `row-${rowCounter++}`,
            phrase: trailing,
            verbs: extracted.verbs,
            nouns: extracted.nouns,
            cells,
            modalWord: trailing.match(MODAL_REGEX)?.[0],
            relationalNoun: relInTrailing?.word,
            lineIndex,
          });
        } else if (!producedForLine) {
          const extracted = extractVerbsAndNouns(line);
          rows.push({
            id: `row-${rowCounter++}`,
            phrase: line,
            verbs: extracted.verbs,
            nouns: extracted.nouns,
            cells: {},
            lineIndex,
          });
        }
      }
    });
  }

  // Always show at least 2 columns
  if (columns.length === 0) {
    ensureColumn('second', '(You)');
    ensureColumn('first', '(I / Me)');
  } else if (columns.length === 1) {
    const onlyKey = columns[0].key;
    if (onlyKey === 'first') ensureColumn('second', '(You)');
    else ensureColumn('first', '(I / Me)');
  }

  const finalColumns = recalculateColumnStats(columns, rows);

  let explicitCount = 0;
  for (const row of rows) {
    for (const token of Object.values(row.cells)) {
      if (token?.kind === 'explicit' || token?.kind === 'inverted') explicitCount += 1;
    }
  }
  const hiddenCount = hiddenPerspectives.length;

  let framingMode: FramingMode = 'Direct Confrontation';
  let framingSummary =
    'Both sides are explicitly named in real time—creating immediate back-and-forth tension.';

  const activeCols = finalColumns.filter((c) => c.anchorCount > 0);
  if (perspectiveArc.length >= 3) {
    framingMode = 'Liberation Arc';
    framingSummary =
      'Agency transforms across stages—from external oppression through spiritual empowerment into collective generational movement.';
  } else if (activeCols.length >= 3) {
    framingMode = hasLeadingPossessiveSubject
      ? 'Third-Person Storytelling'
      : 'Ensemble Perspective';
    framingSummary = hasLeadingPossessiveSubject
      ? `${activeCols.length} perspectives occupy this line: an explicit third-person subject, a hidden possessive observer, and an unseen relational counterpart.`
      : `${activeCols.length} distinct subjects weave through the sentence—expanding the song beyond a two-person duet into a multi-perspective drama.`;
  } else if (hasLeadingPossessiveSubject || finalColumns[0]?.key.startsWith('third')) {
    framingMode = 'Third-Person Storytelling';
    framingSummary =
      'Third-person perspective observes the subject at narrative distance rather than confronting them directly.';
  } else if (activeCols.length <= 1 && hiddenCount === 0) {
    framingMode = 'Internal Monologue';
    framingSummary =
      'Only one grammatical perspective appears on the page—creating solitary introspection or quiet restraint.';
  }

  return {
    columns: finalColumns,
    rows,
    explicitCount,
    hiddenCount,
    framingMode,
    framingSummary,
    dialectLabel,
    perspectiveArc,
    hiddenPerspectives,
    craftInnovations: innovations,
  };
}

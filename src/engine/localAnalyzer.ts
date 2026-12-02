import type { CreativeRewrite, LyricAnalysis, PresetLyric, SetupAndPayoff } from '../types';
import { buildPerspectiveLedger } from './perspectiveParser';

export const PRESET_LYRICS: PresetLyric[] = [
  {
    id: 'why-wont-you-stay',
    title: 'The Doorway Plea',
    tag: 'Direct Confrontation · Explicit',
    lyric: "Why won't you stay with me?",
  },
  {
    id: 'bedroom-bully',
    title: 'Third-Person Legend (3 Cols)',
    tag: 'Hidden Observer · Relational Noun',
    lyric: 'My daddy was a bedroom bully',
  },
  {
    id: 'love-triangle',
    title: 'Love Triangle (4 Cols)',
    tag: 'She · You · I · Implied Observer',
    lyric: 'She told you I was a stranger',
  },
  {
    id: 'redemption-song',
    title: 'Redemption Song (Iyaric)',
    tag: 'Patois · Pivot "But" · I→We',
    lyric:
      'Old pirates, yes, they rob I\nSold I to the merchant ships\nMinutes after they took I\nFrom the bottomless pit\nBut my hand was made strong\nBy the hand of the Almighty\nWe forward in this generation\nTriumphantly',
  },
  {
    id: 'shouldnt-have-called',
    title: '2 AM Regret',
    tag: 'Moral Modal · Past Perfect',
    lyric: "I shouldn't have called you when the lights went out",
  },
  {
    id: 'tell-me-remember',
    title: 'Disguised Desperation',
    tag: 'Implied "You" · Imperative',
    lyric: 'Tell me you still remember how my voice sounds',
  },
  {
    id: 'two-line-duel',
    title: 'Shifting Agency (2-Line)',
    tag: 'Setup & Payoff · Reversal',
    lyric: "Why won't you look at me?\nI never asked you to disappear.",
  },
];

const CURATED_ANALYSES: Record<string, LyricAnalysis> = {
  "why won't you stay with me?": {
    lyrics_analyzed: "Why won't you stay with me?",
    relational_dynamics: {
      explicit_agent: 'you (Grammatical Subject holding choice)',
      explicit_recipient: "me (Object of the preposition 'with')",
      hidden_perspectives: [],
      power_analysis:
        "Creates an acute power imbalance. 'You' holds complete volition over whether the connection survives, while 'me' sits passively at the end of a prepositional phrase ('with me'). Both perspectives are explicitly named on stage, generating immediate real-time confrontation.",
    },
    stylistic_grammar: {
      dialect_or_device: 'Direct Negative Wh-Interrogative (Rhetorical Plea)',
      effect:
        "Disguises an emotional plea inside the grammatical shell of an information-seeking question. Asking 'Why?' doesn't invite a logical debate—it forces the listener to confront the cruelty of walking away.",
    },
    modal_and_agency: {
      key_verbs: ["won't (will not)", 'stay'],
      analysis:
        "Choosing 'won't' instead of 'can't' frames departure as willful rejection rather than tragic impossibility. Paired with the minimal-effort verb 'stay,' the refusal feels deeply personal and deliberate.",
    },
    tense_and_distance: {
      tense: "Present-anchored future volition (modal 'won't' + base verb 'stay')",
      analysis:
        'Places the listener directly in the doorway with zero nostalgic buffer. Looking right at the threshold between now and the next second creates breathless urgency before loss hardens into the past.',
    },
    setup_and_payoff: {
      setup_line: "Why won't you stay with me?",
      pivot_trigger: 'Single-Line Setup Hook (Open Interrogative "Why")',
      payoff_line: '(Unresolved — demands a silent pause or an answering verse)',
      structural_explanation:
        'As a standalone line, this functions as a high-tension Setup Hook or chorus centerpiece. Ending on an unanswered question leaves harmonic and emotional air suspended, pulling the listener forward to hear the refusal or confession that follows.',
    },
    creative_rewrites: [
      {
        original_line: "Why won't you stay with me?",
        variation: "Why can't you stay with me?",
        grammatical_shift: "Modal swap: 'won't' (volition/refusal) -> 'can't' (ability/constraint)",
        new_meaning:
          'Removes the sting of willful rejection and reframes parting as tragic impossibility—shifting confrontation into shared heartbreak over an unseen barrier.',
      },
      {
        original_line: "Why won't you stay with me?",
        variation: "Why didn't you stay with me?",
        grammatical_shift: "Tense shift: present/future modal 'won't' -> simple past auxiliary 'didn't'",
        new_meaning:
          'Pulls the lyric out of live crisis into the aftermath. The door is already closed, turning a last-second plea into haunting post-mortem grief.',
      },
    ],
  },

  'my daddy was a bedroom bully': {
    lyrics_analyzed: 'My daddy was a bedroom bully',
    relational_dynamics: {
      explicit_agent: 'My daddy (Explicit Third-Person Subject)',
      explicit_recipient: 'Unwritten direct object — implied via relational noun "bully"',
      hidden_perspectives: [
        'Possessive Observer: Speaker hides inside "My" as a narrator recounting lineage',
        'Implied Partner(s): Relational noun "bully" requires an unseen counterpart on the receiving end',
      ],
      power_analysis:
        'Unlike direct confrontation where "you" and "me" collide, three perspectives occupy this single line. "My daddy" holds the active legend, the speaker steps back into possessive narration ("My"), and the relational noun "bully" automatically conjures an unnamed partner experiencing that dominance.',
    },
    stylistic_grammar: {
      dialect_or_device: 'Dancehall / Vernacular Possessive Framing + Relational Identity Noun',
      effect:
        'Fusing an intimate kinship term ("My daddy") with provocative alliteration ("bedroom bully") turns third-person folklore into swaggering lineage mythology—signaling inherited power indirectly without boasting in first person.',
    },
    modal_and_agency: {
      key_verbs: ['was (unmodalized copula)'],
      analysis:
        'Zero modal hedging (no "might be" or "used to try"). The bare copula "was" fused to a noun identity presents dominance not as an occasional act, but as an uncontested, permanent essence.',
    },
    tense_and_distance: {
      tense: 'Simple Past Identity Statement ("was")',
      analysis:
        'Past tense creates storytelling distance and folklore weight. Rather than describing an active scene in real time, the speaker invokes inherited history and reputation.',
    },
    setup_and_payoff: {
      setup_line: 'My daddy was a bedroom bully',
      pivot_trigger: 'Single-Line Setup Hook (Character / Origin Declaration)',
      payoff_line: '(Sets up an inevitable "like father, like child" payoff in the following bar)',
      structural_explanation:
        'Functions powerfully as an opening Setup Line. Establishing a larger-than-life parental reputation creates instant narrative anticipation for how the speaker either inherits or breaks that pattern in the next line.',
    },
    creative_rewrites: [
      {
        original_line: 'My daddy was a bedroom bully',
        variation: 'My daddy is a bedroom bully',
        grammatical_shift: 'Tense shift: Simple past ("was") -> Simple present ("is")',
        new_meaning:
          'Collapses past-tense folklore into active, ongoing reality—removing the nostalgic storytelling buffer.',
      },
      {
        original_line: 'My daddy was a bedroom bully',
        variation: 'I was a bedroom bully',
        grammatical_shift: 'Subject shift: Possessive third-person ("My daddy") -> Direct first-person ("I")',
        new_meaning:
          'Drops the narrator shield hidden inside "My." Instead of observing lineage from the sidelines, the speaker steps directly into personal confession.',
      },
    ],
  },

  'she told you i was a stranger': {
    lyrics_analyzed: 'She told you I was a stranger',
    relational_dynamics: {
      explicit_agent: 'She (Primary Narrator / Framing Agent)',
      explicit_recipient: 'you (Direct Listener) & I (Embedded Subject reduced to object of rumor)',
      hidden_perspectives: [
        'Implied Observer / Former Intimate: Relational noun "stranger" defines the speaker through someone else\'s refusal to recognize them',
      ],
      power_analysis:
        'Four perspectives collide inside seven words. "She" controls the narrative by rewriting history; "you" passively absorbs her claim; "I" is trapped inside a subordinate clause with no active verb; and "stranger" invokes the cold gaze of erasure.',
    },
    stylistic_grammar: {
      dialect_or_device: 'Embedded Reported Speech + Relational Erasure Noun',
      effect:
        'Nesting "I was a stranger" inside "She told you..." grammatically enacts powerlessness—putting the speaker’s identity inside someone else’s sentence.',
    },
    modal_and_agency: {
      key_verbs: ['told (reported speech)', 'was (past copula)'],
      analysis:
        'Unmodalized indicative verbs give the rumor devastating finality. "She" gets the transitive action ("told"), while "I" only receives a passive past state ("was").',
    },
    tense_and_distance: {
      tense: 'Double Simple Past ("told" + "was")',
      analysis:
        'Both verbs sit in closed past tense, sealing the betrayal behind glass. The damage to the speaker’s reputation happened off-stage before they could defend themselves.',
    },
    setup_and_payoff: {
      setup_line: 'She told you...',
      pivot_trigger: 'Embedded Clause Hinge ("She told you" -> "I was a stranger")',
      payoff_line: '...I was a stranger',
      structural_explanation:
        'Works either as a devastating mid-verse Payoff Punchline or a bitter Setup for confrontation ("...and you didn\'t even correct her"). The sting lands on the final word "stranger."',
    },
    creative_rewrites: [
      {
        original_line: 'She told you I was a stranger',
        variation: 'You told her I was a stranger',
        grammatical_shift: 'Subject swap: "She -> you" flipped to "You -> her"',
        new_meaning:
          'Turns third-party gossip into direct personal betrayal—making "you" the author of the erasure.',
      },
      {
        original_line: 'She told you I was a stranger',
        variation: 'She told you I am a stranger',
        grammatical_shift: 'Tense shift: Past ("was") -> Present ("am")',
        new_meaning:
          'Pulls the erasure out of finished history into the living room right now—showing the label still governs how "you" look at the speaker today.',
      },
    ],
  },

  'old pirates, yes, they rob i sold i to the merchant ships minutes after they took i from the bottomless pit but my hand was made strong by the hand of the almighty we forward in this generation triumphantly':
    {
      lyrics_analyzed:
        'Old pirates, yes, they rob I\nSold I to the merchant ships\nMinutes after they took I\nFrom the bottomless pit\nBut my hand was made strong\nBy the hand of the Almighty\nWe forward in this generation\nTriumphantly',
      relational_dynamics: {
        explicit_agent:
          'Stage 1: "Old pirates / they" -> Stage 2: "The hand of the Almighty" -> Stage 3: "We"',
        explicit_recipient:
          'Stage 1: "I" (Subject pronoun in object slot) -> Stage 2: "My hand" -> Stage 3: Intransitive collective motion',
        hidden_perspectives: [
          'Possessive Anchor: "My hand" bridges individual endurance into embodied personal strength',
          'Collective Expansion (I -> My -> We): Line 7 invites the listener inside the generational "We"',
        ],
        power_analysis:
          'A three-stage revolution in grammatical power. Captors ("Old pirates / they") hold physical force in Lines 1–4, yet the narrator refuses the passive object "me" by keeping "I" in every line. Power then transfers via passive divine empowerment ("By the hand of the Almighty") before exploding into self-propelled collective liberation ("We").',
      },
      stylistic_grammar: {
        dialect_or_device:
          'Jamaican Patois / Iyaric ("I-and-I" Subject-Object Inversion) + Zero-Derivation Verb ("We forward")',
        effect:
          'Breaking standard English is the emotional engine of the song. Using "I" instead of "me" ("rob I", "sold I", "took I") rejects passive victimhood and asserts spiritual equality, while converting "forward" from direction into an active verb makes generational progress feel unstoppable.',
      },
      modal_and_agency: {
        key_verbs: [
          'rob / sold / took (external force)',
          'was made strong (passive spiritual transfer)',
          'forward (zero-derivation active verb)',
        ],
        analysis:
          'No hedging modal verbs appear anywhere in the verse—every verb lands as historical testimony or prophetic certainty. Turning "forward" directly into the main verb eliminates helper verbs like "move," fusing identity and momentum into one word.',
      },
      tense_and_distance: {
        tense: 'Historical Present ("rob") -> Simple Past ("sold / took / was made") -> Timeless Present ("forward")',
        analysis:
          'Opening with historical present "rob I" collapses centuries of captivity into immediate witness, moves through historical past ("sold", "took", "was made"), and resolves in timeless present ("We forward in this generation"), connecting ancestral survival directly to today.',
      },
      setup_and_payoff: {
        setup_line:
          'Old pirates, yes, they rob I / Sold I to the merchant ships / Minutes after they took I / From the bottomless pit',
        pivot_trigger: '"Yes," (testimonial anchor in Line 1) & "But" (the decisive structural hinge in Line 5)',
        payoff_line:
          'But my hand was made strong / By the hand of the Almighty / We forward in this generation / Triumphantly',
        structural_explanation:
          'Lines 1–4 build unbearable historical compression—pirates, merchant ships, bottomless pit—with the conversational interjection "yes," grounding it as lived truth. The single conjunction "But" at Line 5 flips the entire axis of gravity from captivity to divine strength and collective triumph.',
      },
      creative_rewrites: [
        {
          original_line: 'Old pirates, yes, they rob I / Sold I to the merchant ships',
          variation: 'Old pirates, yes, they robbed me / Sold me to the merchant ships',
          grammatical_shift: 'Dialect normalization: Iyaric "rob I / sold I" -> Standard English object "me"',
          new_meaning:
            'Erases the linguistic resistance inside captivity. Switching "I" to passive "me" turns sovereign testimony into conventional victimhood.',
        },
        {
          original_line: 'But my hand was made strong',
          variation: 'And my hand was made strong',
          grammatical_shift: 'Pivot word swap: Adversative "But" -> Additive "And"',
          new_meaning:
            'Weakens the dramatic reversal. "But" directly defies the bottomless pit; "And" flattens a triumphant spiritual turn into a routine sequence of events.',
        },
      ],
    },

  "i shouldn't have called you when the lights went out": {
    lyrics_analyzed: "I shouldn't have called you when the lights went out",
    relational_dynamics: {
      explicit_agent: 'I (Active self-prosecuting Agent) & the lights (Inanimate secondary agent)',
      explicit_recipient: 'you (Silent direct object of "called")',
      hidden_perspectives: [
        'Environmental Proxy: Giving "the lights" their own verb ("went out") subtly shifts blame onto darkness and solitude',
      ],
      power_analysis:
        'The speaker owns the action ("I") yet immediately puts themselves on trial for it. Leaving "you" without a responding verb turns the call into a one-sided echo in the dark.',
    },
    stylistic_grammar: {
      dialect_or_device: 'Past Modal Perfect Self-Indictment + Temporal Clause Shield',
      effect:
        'Tucking "when the lights went out" at the end softens raw vulnerability by attributing the moment of weakness to atmosphere.',
    },
    modal_and_agency: {
      key_verbs: ["shouldn't have", 'called', 'went out'],
      analysis:
        '"Shouldn\'t have" is the modal of moral regret and broken personal boundaries—confessing full agency alongside morning-after embarrassment.',
    },
    tense_and_distance: {
      tense: 'Past Modal Perfect ("shouldn\'t have called") + Simple Past ("went out")',
      analysis:
        'Looks back from the morning after. That temporal distance creates clear-eyed self-reproach over an action that can no longer be unsent.',
    },
    setup_and_payoff: {
      setup_line: "I shouldn't have called you",
      pivot_trigger: 'Temporal Conjunction ("when")',
      payoff_line: 'when the lights went out',
      structural_explanation:
        'Works as a classic confession Setup Line. The opening clause states the mistake cleanly, while the pivot "when" drops the listener into the sensory scene that triggered the relapse.',
    },
    creative_rewrites: [
      {
        original_line: "I shouldn't have called you when the lights went out",
        variation: "I couldn't stop calling you when the lights went out",
        grammatical_shift: "Modal swap: 'shouldn't have' (moral regret) -> 'couldn't stop' (compulsion)",
        new_meaning:
          'Replaces cool morning-after guilt with raw involuntary pull—the speaker no longer judges a slip-up; they confess losing control.',
      },
      {
        original_line: "I shouldn't have called you when the lights went out",
        variation: "I shouldn't call you when the lights go out",
        grammatical_shift: 'Tense shift: Past perfect -> Habitual present ("call" / "go out")',
        new_meaning:
          'Turns a one-time mistake into an ongoing nightly cycle the speaker is still fighting to break.',
      },
    ],
  },

  'tell me you still remember how my voice sounds': {
    lyrics_analyzed: 'Tell me you still remember how my voice sounds',
    relational_dynamics: {
      explicit_agent: 'Implied "you" (Imperative Subject & Experiencer of "remember")',
      explicit_recipient: 'me (Indirect object) & my voice (Sensory proxy for self)',
      hidden_perspectives: [
        'Implied Imperative Subject: Bare command "Tell" silently targets "you"',
        'Possessive Proxy: "my voice" shrinks the speaker down to a single fading sensory trace',
      ],
      power_analysis:
        'Though the speaker issues a grammatical command, all emotional power rests with "you"—only the listener holds custody of memory.',
    },
    stylistic_grammar: {
      dialect_or_device: 'Imperative Plea + Presuppositional Aspect Adverb ("still")',
      effect:
        'Using the tiny adverb "still" quietly presupposes that forgetting is already underway—injecting ache into what looks like an order.',
    },
    modal_and_agency: {
      key_verbs: ['Tell (imperative)', 'still (aspectual adverb)', 'remember', 'sounds'],
      analysis:
        'The bare imperative demands verbal rescue while "still" fights against time and emotional erosion in real time.',
    },
    tense_and_distance: {
      tense: 'Present Imperative + Present Simple ("remember", "sounds")',
      analysis:
        'Insisting on present-tense "sounds" (not "sounded") clings to immediacy—resisting the dread of becoming a past-tense ghost.',
    },
    setup_and_payoff: {
      setup_line: 'Tell me you still remember',
      pivot_trigger: 'Single-Line Bridge / Pre-Chorus Plea ("still")',
      payoff_line: 'how my voice sounds',
      structural_explanation:
        'Functions as an aching Pre-Chorus Setup or fragile Payoff line. The command opens urgently, and the intimate physical detail ("how my voice sounds") lands the emotional gut-punch.',
    },
    creative_rewrites: [
      {
        original_line: 'Tell me you still remember how my voice sounds',
        variation: 'Do you still remember how my voice sounds?',
        grammatical_shift: 'Speech act shift: Imperative ("Tell me") -> Polar question ("Do you")',
        new_meaning:
          'Drops the defensive armor of a command and exposes the speaker to a devastating "no."',
      },
      {
        original_line: 'Tell me you still remember how my voice sounds',
        variation: 'Tell me you still remember how my voice sounded',
        grammatical_shift: 'Tense shift: Present ("sounds") -> Simple past ("sounded")',
        new_meaning:
          'Quietly accepts that the speaker belongs to a closed chapter—turning urgent pleading into nostalgic elegy.',
      },
    ],
  },

  "why won't you look at me? i never asked you to disappear.": {
    lyrics_analyzed: "Why won't you look at me?\nI never asked you to disappear.",
    relational_dynamics: {
      explicit_agent: "Line 1: 'you' (Refusing gaze) -> Line 2: 'I' (Reclaiming narrative boundary)",
      explicit_recipient: "Line 1: 'me' (Unseen object) -> Line 2: 'you' (Confronted counterpart)",
      hidden_perspectives: [],
      power_analysis:
        'Across two lines, grammatical power flips completely. Line 1 leaves "me" begging to be seen while "you" controls attention; Line 2 seizes Subject 1 ("I") to reject false blame.',
    },
    stylistic_grammar: {
      dialect_or_device: 'Antithetical Couplet Reversal (Interrogative -> Emphatic Declarative)',
      effect:
        'Swapping from a vulnerable question into an absolute negative statement ("never") creates a sharp rhythmic jolt that stops the listener cold.',
    },
    modal_and_agency: {
      key_verbs: ["won't (will not)", 'look', 'never asked', 'disappear'],
      analysis:
        '"Won\'t" frames averted eyes as deliberate avoidance, while "never asked" draws a firm boundary refusing responsibility for the other person’s vanishing act.',
    },
    tense_and_distance: {
      tense: 'Tense Shift: Present Volitional ("won\'t look") -> Simple Past ("never asked")',
      analysis:
        'Jumping from present confrontation to past defense exposes an unspoken backstory fueling the silence right now.',
    },
    setup_and_payoff: {
      setup_line: "Why won't you look at me?",
      pivot_trigger: 'Line-Break Subject Flip ("you ... me" -> "I ... you")',
      payoff_line: 'I never asked you to disappear.',
      structural_explanation:
        'Line 1 sets up immediate physical tension (refused eye contact). Instead of continuing to beg, the line break pivots into a cutting Payoff Line that dismantles the listener’s unspoken excuse.',
    },
    creative_rewrites: [
      {
        original_line: "Why won't you look at me?",
        variation: "Why can't you look at me?",
        grammatical_shift: "Modal swap: 'won't' (stubborn avoidance) -> 'can't' (shame/inability)",
        new_meaning:
          'Shifts the accusation into sorrowful curiosity—implying guilt or heartbreak is physically preventing eye contact.',
      },
      {
        original_line: 'I never asked you to disappear.',
        variation: 'But I never asked you to disappear.',
        grammatical_shift: 'Pivot insertion: Adding adversative conjunction "But"',
        new_meaning:
          'Softens the blunt confrontation into a wounded defense, connecting both lines into one breathless argument.',
      },
    ],
  },
};

interface ModalProfile {
  word: string;
  nuance: string;
}

const MODAL_DICTIONARY: Array<{ pattern: RegExp; profile: ModalProfile }> = [
  {
    pattern: /\bwon't\b|\bwont\b|\bwill not\b/i,
    profile: {
      word: "won't",
      nuance:
        "'won't' signals deliberate volition—framing inaction as an intentional refusal rather than an inability.",
    },
  },
  {
    pattern: /\bcan't\b|\bcant\b|\bcannot\b/i,
    profile: {
      word: "can't",
      nuance:
        "'can't' shifts tension from stubborn choice to tragic impossibility or emotional constraint.",
    },
  },
  {
    pattern: /\bshouldn't\b|\bshouldnt\b/i,
    profile: {
      word: "shouldn't",
      nuance:
        "'shouldn't' introduces moral friction and hindsight—holding the speaker or listener accountable for a crossed boundary.",
    },
  },
  {
    pattern: /\bshould\b/i,
    profile: {
      word: 'should',
      nuance:
        "'should' measures reality against an idealized standard, highlighting the gap between duty and action.",
    },
  },
  {
    pattern: /\bwouldn't\b|\bwouldnt\b/i,
    profile: {
      word: "wouldn't",
      nuance: "'wouldn't' signals guarded withholding—a boundary the agent refuses to cross.",
    },
  },
  {
    pattern: /\bwould\b|'d\b/i,
    profile: {
      word: 'would',
      nuance: "'would' opens conditional longing or an alternate-universe promise.",
    },
  },
  {
    pattern: /\bcouldn't\b|\bcouldnt\b/i,
    profile: {
      word: "couldn't",
      nuance: "'couldn't' casts a past failure as involuntary helplessness rather than neglect.",
    },
  },
  {
    pattern: /\bcould\b/i,
    profile: {
      word: 'could',
      nuance: "'could' cracks the door open—tentative and aware that possibility is not commitment.",
    },
  },
  {
    pattern: /\bmust\b|\bhave to\b|\bneed to\b/i,
    profile: {
      word: 'must / need to',
      nuance: 'Deontic necessity strips away casual choice, injecting survival urgency into the line.',
    },
  },
  {
    pattern: /\bwill\b|'ll\b/i,
    profile: {
      word: 'will',
      nuance: "'will' projects fierce resolve, a vow, or inevitability into the future.",
    },
  },
  {
    pattern: /\bdidn't\b|\bdidnt\b/i,
    profile: {
      word: "didn't",
      nuance: "'didn't' points to an irreversible past omission rather than present willpower.",
    },
  },
  {
    pattern: /\bdon't\b|\bdont\b|\bdoesn't\b/i,
    profile: {
      word: "don't",
      nuance: "'don't' anchors resistance in ongoing present habit or immediate prohibition.",
    },
  },
  {
    pattern: /\bnever\b/i,
    profile: {
      word: 'never',
      nuance: "'never' escalates a single hurt into timeless, all-or-nothing finality.",
    },
  },
];

function normalizeKey(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function buildSetupAndPayoff(lyric: string): SetupAndPayoff {
  const lines = lyric
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 1) {
    const line = lines[0];
    const isQuestion =
      line.includes('?') ||
      /^(why|how|when|where|who|what|do|does|did|will|won't|can|can't|would|could)\b/i.test(line);
    const hasInnerPivot = line.match(/\b(but|yet|still|when|while|before|until|and I)\b/i);

    if (hasInnerPivot && hasInnerPivot.index && hasInnerPivot.index > 6) {
      const idx = hasInnerPivot.index;
      const setup = line.slice(0, idx).trim().replace(/[,;]+$/, '');
      const payoff = line.slice(idx).trim();
      return {
        setup_line: setup,
        pivot_trigger: `Intra-Line Pivot ("${hasInnerPivot[1]}")`,
        payoff_line: payoff,
        structural_explanation: `Even inside a single bar, "${hasInnerPivot[1]}" acts as a miniature hinge—establishing tension in the first half before landing the emotional turn or context in the second half.`,
      };
    }

    if (isQuestion) {
      return {
        setup_line: line,
        pivot_trigger: 'Single-Line Setup Hook (Open Interrogative)',
        payoff_line: '(Unresolved — waits for an answering line or instrumental drop)',
        structural_explanation:
          'Functions best as a high-tension Setup Hook or chorus opener. An unanswered question leaves emotional gravity suspended so the listener leans in for the response.',
      };
    }

    return {
      setup_line: '(Preceding verse context or quiet breath)',
      pivot_trigger: 'Single-Line Payoff / Statement Anchor',
      payoff_line: line,
      structural_explanation:
        'As a standalone declarative line, this lands with the finality of a Payoff Punchline or thesis bar—summing up an emotional truth or character identity in one decisive stroke.',
    };
  }

  // Multi-line verse: hunt for explicit pivot trigger line ("But", "Yet", "Still", "However", "Then", "Until", "Now")
  const pivotRegex = /^(but|yet|still|though|although|however|instead|until|then|now|so)\b/i;
  let pivotLineIdx = -1;
  let pivotWord = '';

  for (let i = 1; i < lines.length; i++) {
    const m = lines[i].match(pivotRegex);
    if (m) {
      pivotLineIdx = i;
      pivotWord = m[1];
      break;
    }
  }

  // Also check conversational interjections like "yes,"
  const interjectionMatch = lyric.match(/\b(yes,|no,|well,|listen,)\b/i);

  if (pivotLineIdx !== -1) {
    const setupLines = lines.slice(0, pivotLineIdx).join(' / ');
    const payoffLines = lines.slice(pivotLineIdx).join(' / ');
    const triggerDesc = interjectionMatch
      ? `"${pivotWord}" (Line ${pivotLineIdx + 1} turn) + "${interjectionMatch[1].replace(/,$/, '')}" (conversational anchor)`
      : `"${pivotWord}" (Line ${pivotLineIdx + 1} conjunction pivot)`;

    return {
      setup_line: setupLines,
      pivot_trigger: triggerDesc,
      payoff_line: payoffLines,
      structural_explanation: `Lines 1–${pivotLineIdx} build the narrative setup and tension. The pivot word "${pivotWord}" on Line ${
        pivotLineIdx + 1
      } reverses or elevates the verse's emotional direction into the payoff.`,
    };
  }

  // No explicit conjunction pivot: split cleanly between setup lines and final payoff line(s)
  const splitAt = lines.length >= 4 ? Math.ceil(lines.length / 2) : lines.length - 1;
  return {
    setup_line: lines.slice(0, splitAt).join(' / '),
    pivot_trigger: interjectionMatch
      ? `"${interjectionMatch[1].replace(/,$/, '')}" + Structural Line Break`
      : 'Implicit Line-Break Turn (No Conjunction)',
    payoff_line: lines.slice(splitAt).join(' / '),
    structural_explanation:
      'Without an explicit conjunction like "But," the white space between lines does the pivoting—letting the payoff collide abruptly against the setup for maximum emotional contrast.',
  };
}

function generateDynamicRewrites(lyric: string): CreativeRewrite[] {
  const rewrites: CreativeRewrite[] = [];
  const lines = lyric
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const targetLine = lines[0] ?? lyric.trim();

  const modalSwaps: Array<{ regex: RegExp; replacement: string; shift: string; meaning: string }> = [
    {
      regex: /\bwon't\b|\bwont\b/i,
      replacement: "can't",
      shift: "Modal swap: 'won't' (willful refusal) -> 'can't' (tragic impossibility)",
      meaning:
        'Transforms deliberate rejection into helpless constraint—shifting blame into shared heartbreak.',
    },
    {
      regex: /\bcan't\b|\bcant\b/i,
      replacement: "won't",
      shift: "Modal swap: 'can't' (inability) -> 'won't' (willful refusal)",
      meaning:
        'Sharpens the emotional edge—what sounded like helplessness now reads as a conscious refusal.',
    },
    {
      regex: /\bshouldn't\b/i,
      replacement: "couldn't",
      shift: "Modal swap: 'shouldn't' (moral regret) -> 'couldn't' (compulsion)",
      meaning: 'Moves the lyric from self-judgment into involuntary emotional pull.',
    },
    {
      regex: /\bshould\b/i,
      replacement: 'could',
      shift: "Modal swap: 'should' (obligation) -> 'could' (open possibility)",
      meaning: 'Softens moral expectation into tentative invitation.',
    },
    {
      regex: /\bwould\b/i,
      replacement: 'will',
      shift: "Modal swap: 'would' (hypothetical) -> 'will' (certainty/vow)",
      meaning: 'Collapses safe daydreaming into direct commitment.',
    },
    {
      regex: /\bcould\b/i,
      replacement: 'would',
      shift: "Modal swap: 'could' (capability) -> 'would' (willingness)",
      meaning: 'Shifts focus from possibility to whether the heart is actually willing.',
    },
    {
      regex: /\bdon't\b|\bdont\b/i,
      replacement: "won't",
      shift: "Auxiliary -> Volitional Modal: 'don't' -> 'won't'",
      meaning: 'Elevates neutral present negation into stubborn personal resistance.',
    },
    {
      regex: /\bdidn't\b|\bdidnt\b/i,
      replacement: "wouldn't",
      shift: "Auxiliary -> Volitional Modal: 'didn't' (omission) -> 'wouldn't' (refusal)",
      meaning: 'Turns an accidental omission into deliberate withholding.',
    },
  ];

  for (const swap of modalSwaps) {
    if (swap.regex.test(targetLine)) {
      const varied = targetLine.replace(swap.regex, swap.replacement);
      if (varied.toLowerCase() !== targetLine.toLowerCase()) {
        rewrites.push({
          original_line: targetLine,
          variation: varied,
          grammatical_shift: swap.shift,
          new_meaning: swap.meaning,
        });
        break;
      }
    }
  }

  // Check for a pivot line rewrite ("But" -> "And" or "Yet") on multi-line verses
  const pivotLine = lines.find((l) => /^but\b/i.test(l));
  if (rewrites.length < 2 && pivotLine) {
    rewrites.push({
      original_line: pivotLine,
      variation: pivotLine.replace(/^but\b/i, 'Still,'),
      grammatical_shift: 'Pivot trigger swap: "But" (direct contrast) -> "Still," (weary endurance)',
      new_meaning:
        'Changes the energy of the turn from sharp defiance into quiet resilience that survives despite everything before it.',
    });
  }

  // Tense swap
  const tenseSwaps: Array<{ regex: RegExp; replacement: string; shift: string; meaning: string }> = [
    {
      regex: /\bwon't\b|\bwont\b/i,
      replacement: "didn't",
      shift: "Tense shift: Present/future volition ('won't') -> Simple past ('didn't')",
      meaning: 'Moves the lyric out of live crisis into irreversible aftermath.',
    },
    {
      regex: /\bdon't\b|\bdont\b/i,
      replacement: "didn't",
      shift: "Tense shift: Present ('don't') -> Simple past ('didn't')",
      meaning: 'Creates retrospective emotional distance from an active conflict.',
    },
    {
      regex: /\bwas\b/i,
      replacement: 'is',
      shift: "Tense shift: Past ('was') -> Present ('is')",
      meaning: 'Pulls a closed memory back into immediate, live tension right now.',
    },
    {
      regex: /\bis\b/i,
      replacement: 'was',
      shift: "Tense shift: Present ('is') -> Past ('was')",
      meaning: 'Places the identity cleanly into nostalgic memory and storytelling distance.',
    },
  ];

  for (const swap of tenseSwaps) {
    if (rewrites.length >= 2) break;
    if (swap.regex.test(targetLine)) {
      const varied = targetLine.replace(swap.regex, swap.replacement);
      if (
        varied.toLowerCase() !== targetLine.toLowerCase() &&
        !rewrites.some((r) => r.variation.toLowerCase() === varied.toLowerCase())
      ) {
        rewrites.push({
          original_line: targetLine,
          variation: varied,
          grammatical_shift: swap.shift,
          new_meaning: swap.meaning,
        });
        break;
      }
    }
  }

  // Perspective flip fallback
  if (rewrites.length < 2 && /\byou\b/i.test(targetLine) && /\b(i|me)\b/i.test(targetLine)) {
    const flipped = targetLine
      .replace(/\byou\b/gi, '__SUBJ_ME__')
      .replace(/\bme\b/gi, '__OBJ_YOU__')
      .replace(/\bI\b/g, '__SUBJ_YOU__')
      .replace(/__SUBJ_ME__/g, 'I')
      .replace(/__OBJ_YOU__/g, 'you')
      .replace(/__SUBJ_YOU__/g, 'you');

    if (flipped.toLowerCase() !== targetLine.toLowerCase()) {
      rewrites.push({
        original_line: targetLine,
        variation: flipped,
        grammatical_shift: 'Perspective flip: Swapping Subject (Agent) and Object (Recipient)',
        new_meaning:
          'Inverts the emotional power axis completely—handing agency to whoever was previously waiting or enduring.',
      });
    }
  }

  if (rewrites.length < 2) {
    const cleaned = targetLine.replace(/[?!.]+$/, '');
    const pref = targetLine.endsWith('?')
      ? `But ${cleaned.charAt(0).toLowerCase()}${cleaned.slice(1)}.`
      : `Why ${cleaned.charAt(0).toLowerCase()}${cleaned.slice(1)}?`;
    rewrites.push({
      original_line: targetLine,
      variation: pref,
      grammatical_shift: targetLine.endsWith('?')
        ? 'Pivot & Speech Act shift: Question -> Adversative Declarative ("But...")'
        : 'Speech Act shift: Declarative -> Wh-Interrogative ("Why...?")',
      new_meaning: targetLine.endsWith('?')
        ? 'Turns an open plea into a defiant counter-statement.'
        : 'Cracks a settled statement open into an unresolved wound that demands an answer.',
    });
  }

  return rewrites.slice(0, 2);
}

export function analyzeLyricLocally(rawLyric: string): LyricAnalysis {
  const lyric = rawLyric.trim();
  const exactKey = normalizeKey(lyric);
  if (CURATED_ANALYSES[exactKey]) {
    return {
      ...CURATED_ANALYSES[exactKey],
      lyrics_analyzed: lyric,
    };
  }

  const lower = lyric.toLowerCase();
  const ledger = buildPerspectiveLedger(lyric);
  const hiddenNotes = ledger.hiddenPerspectives;

  // 1. Relational Dynamics
  const hasYou = /\b(you|your|you're|you'll|you'd|you've)\b/i.test(lyric);
  const hasI = /\b(i|i'm|i'll|i'd|i've|my)\b/i.test(lyric);
  const hasMe = /\b(me|myself)\b/i.test(lyric);
  const hasWe = /\b(we|us|our|we're|we'll)\b/i.test(lyric);
  const hasThird = /\b(he|him|she|her|they|them)\b/i.test(lyric);
  const hasLeadingPossessive = /^(my|our|your|his|her|their)\s+[a-z]+/i.test(lyric);

  let explicitAgent = 'Speaker (Implied Agent)';
  let explicitRecipient = 'Unspoken Listener / World';
  let powerAnalysis =
    'Centers on an internal landscape without naming a direct grammatical foil, pulling the listener inside solitary consciousness.';

  const youPos = lower.search(/\byou\b/);
  const iPos = lower.search(/\bi\b/);

  if (hasLeadingPossessive) {
    const match = lyric.match(/^((?:my|our|your|his|her|their)\s+[a-z]+)/i);
    const subjPhrase = match ? match[1] : 'Third-Person Subject';
    explicitAgent = `${subjPhrase} (Explicit Third-Person Subject)`;
    explicitRecipient = 'No direct object named — counterpart implied through framing';
    powerAnalysis = `Uses third-person storytelling rather than direct confrontation. "${subjPhrase}" carries the active identity while the speaker steps back into a possessive determiner as an observer.`;
  } else if (hasYou && (hasMe || hasI)) {
    if (youPos !== -1 && (iPos === -1 || youPos < iPos) && hasMe) {
      explicitAgent = 'you (Active Grammatical Subject)';
      explicitRecipient = 'me (Affected Object / Recipient)';
      powerAnalysis =
        "Hands primary power to 'you' as the active Agent while positioning 'me' as the vulnerable Recipient absorbing the impact of their decision.";
    } else if (iPos !== -1 && (youPos === -1 || iPos < youPos)) {
      explicitAgent = 'I (Active Grammatical Subject)';
      explicitRecipient = 'you (Direct / Indirect Object)';
      powerAnalysis =
        "By leading with 'I' as Subject, the speaker claims narrative ownership over the action while directing the emotional weight squarely at 'you.'";
    } else {
      explicitAgent = 'Interlocking Subjects (I & you)';
      explicitRecipient = 'Mutual Counterparts (me / you)';
      powerAnalysis =
        "Agency trades hands between 'I' and 'you,' creating a relational tug-of-war where neither side surrenders control.";
    }
  } else if (hasWe) {
    explicitAgent = 'we (Collective Subject)';
    explicitRecipient = 'us / Shared Fate';
    powerAnalysis =
      "Plural 'we' binds multiple perspectives into shared momentum—expanding personal feeling into solidarity.";
  } else if (hasThird) {
    explicitAgent = 'Third-Person Figure (he / she / they)';
    explicitRecipient = hasMe ? 'me (Speaker as Affected Object)' : 'Observed Counterpart';
    powerAnalysis =
      'Third-person framing places the subject just outside direct address, turning the line into a story told sideways.';
  } else if (hasYou) {
    explicitAgent = 'you (Addressed Subject)';
    explicitRecipient = 'Implied Speaker (Unstated Listener)';
    powerAnalysis =
      "Every spotlight points outward at 'you' while the speaker erases themselves from the grammar for quiet restraint.";
  } else if (hasI) {
    explicitAgent = 'I (Self-Contained Subject)';
    explicitRecipient = 'Internal Self / Implicit Listener';
    powerAnalysis =
      "With 'I' occupying the entire frame, the tension turns inward like an unfiltered late-night confession.";
  }

  const hiddenList = hiddenNotes.map(
    (h) => `${h.trigger} -> ${h.inferredSubject} (${h.kind.replace('_', ' ')})`
  );

  // 2. Dialect & Intentional Rule-Breaking (Stylistic Grammar)
  let dialectOrDevice = 'Standard Lyrical Syntax · Direct Emotional Cadence';
  let stylisticEffect =
    'Uses uncluttered, transparent grammar so the emotional subtext lands cleanly without ornate distraction—letting pronoun placement and verb choice carry the tension.';

  if (ledger.craftInnovations.length > 0) {
    dialectOrDevice = ledger.dialectLabel
      ? `${ledger.dialectLabel} · ${ledger.craftInnovations.map((c) => c.badge).join(' + ')}`
      : ledger.craftInnovations.map((c) => c.badge).join(' + ');
    stylisticEffect = ledger.craftInnovations.map((c) => `${c.trigger}: ${c.explanation}`).join(' ');
  } else if (lyric.includes('?')) {
    dialectOrDevice = 'Rhetorical Interrogative Framing';
    stylisticEffect =
      'Uses the form of a question to disguise emotional urgency or accusation—inviting the listener into unresolved dramatic tension.';
  } else if (/^(tell|stay|leave|look|hold|let|come|give|stop|wait|remember)\b/i.test(lyric)) {
    dialectOrDevice = 'Bare Imperative Directness';
    stylisticEffect =
      'Omits the subject pronoun altogether to launch straight into the verb, giving a fragile plea the urgent rhythm of a command.';
  }

  // 3. Modal Verbs & Agency
  const matchedModals = MODAL_DICTIONARY.filter((m) => m.pattern.test(lyric)).map((m) => m.profile);
  const keyVerbs =
    matchedModals.length > 0 ? matchedModals.map((m) => m.word) : ['Indicative Main Verb (Unmodalized)'];
  const modalAnalysis =
    matchedModals.length > 0
      ? matchedModals.map((m) => m.nuance).join(' ')
      : 'No hedging modal verb softens this line. Relying on bare indicative verbs lands the emotional claim as unvarnished fact.';

  // 4. Tense & Emotional Distance
  const hasPast =
    /\b(was|were|did|didn't|had|hadn't|went|left|told|called|asked|said|knew|felt|lost|loved|used to|sold|took|made|broke|gave)\b|\b\w+ed\b/i.test(
      lyric
    );
  const hasFutureOrVolition = /\b(will|won't|wont|'ll|going to|gonna)\b/i.test(lyric);
  const hasPresent =
    /\b(am|is|are|do|don't|does|can|can't|still|now|here|stay|leave|look|tell|know|feel|want|need|sounds|remember|rob|forward)\b/i.test(
      lyric
    );
  const hasPerfect = /\b(have|has|had|'ve)\s+\w+(ed|en|ne|lt|st|ld)\b/i.test(lyric);

  let tense = 'Simple Present (Immediate)';
  let tenseAnalysis =
    'Anchored in the present tense, the line unfolds with zero protective buffer—dropping the listener directly inside the unresolved moment.';

  if (hasPerfect) {
    tense = 'Perfect Aspect (Past Action with Present Weight)';
    tenseAnalysis =
      'Bridges past and present: the event already occurred, yet its emotional fallout still vibrates inside the room.';
  } else if (hasPast && (hasPresent || hasFutureOrVolition)) {
    tense = 'Mixed Tense Shift (Past <-> Present/Future)';
    tenseAnalysis =
      'Shifting tenses inside the same lyrical breath exposes tension between a defining memory and an urgent living reality.';
  } else if (hasPast) {
    tense = 'Simple Past (Retrospective Distance)';
    tenseAnalysis =
      'Builds a pane of glass between the speaker and the wound—leaning toward elegy, hindsight, or storytelling legend.';
  } else if (hasFutureOrVolition) {
    tense = 'Present-Anchored Future / Volitional Tense';
    tenseAnalysis =
      'Perched on the threshold between now and the next second, creating breathless suspense before the outcome solidifies.';
  }

  // 5. Setup & Payoff Mapper
  const setupAndPayoff = buildSetupAndPayoff(lyric);

  return {
    lyrics_analyzed: lyric,
    relational_dynamics: {
      explicit_agent: explicitAgent,
      explicit_recipient: explicitRecipient,
      hidden_perspectives: hiddenList,
      power_analysis: powerAnalysis,
    },
    stylistic_grammar: {
      dialect_or_device: dialectOrDevice,
      effect: stylisticEffect,
    },
    modal_and_agency: {
      key_verbs: keyVerbs,
      analysis: modalAnalysis,
    },
    tense_and_distance: {
      tense,
      analysis: tenseAnalysis,
    },
    setup_and_payoff: setupAndPayoff,
    creative_rewrites: generateDynamicRewrites(lyric),
  };
}

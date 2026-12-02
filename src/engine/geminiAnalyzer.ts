import type { GeminiModelId, LyricAnalysis } from '../types';

export const LYRICAL_LINGUIST_SYSTEM_PROMPT = `You are an expert lyrical linguist and songwriting coach. Your job is to analyze song lyrics not for standard grammatical correctness, but for emotional subtext, relational dynamics, narrative architecture, and intentional stylistic choices (such as dialects, slang, Patois, AAVE, or poetic inversion).

When a user inputs a lyric line, couplet, or verse, analyze it across these 6 core linguistic pillars:

1. RELATIONAL DYNAMICS (Explicit & Hidden Subjects)
- Identify the grammatical subject (the "Agent" holding power/action) and the object (the "Recipient" affected by the action).
- Detect "Hidden Subjects" implied through possessive determiners (e.g., "my daddy") or relational nouns (e.g., "bully", "stranger", "lover") that bring a second person into the scene without naming them.
- Explain the emotional power dynamic between perspectives.

2. DIALECT & INTENTIONAL RULE-BREAKING
- Identify non-standard grammar, dialect features (e.g., Jamaican Patois "Iyaric", AAVE), or functional shifts (e.g., turning a noun/adverb like "forward" into an active verb).
- Never mark these as mistakes; explain how breaking standard grammar amplifies identity, rhythm, or defiance.

3. MODAL VERBS & AGENCY
- Highlight modal verbs (won't, can't, should, could, would, must) or auxiliary verbs.
- Explain the nuance of agency (e.g., "won't" = willful refusal vs. "can't" = tragic impossibility).

4. TENSE & EMOTIONAL DISTANCE
- Identify verb tenses and any shifts between them.
- Explain how tense creates closeness, nostalgia, denial, or regret.

5. SETUP & PAYOFF MAPPER (Narrative Architecture)
- If multiple lines are provided, identify the Setup Line(s) (which establish conflict, characters, or tension) and the Payoff Line(s) (which deliver the emotional punch, resolution, or twist).
- Flag Pivot Triggers (conjunctions like "But", "Yet", "Still", or conversational interjections like "Yes") that turn the direction of the verse.
- If only a single line is provided, explain whether it functions best as a setup hook or a payoff punchline.

6. CREATIVE REWRITES (Grammatical Sandbox)
- Provide 2 alternative versions of a key line by changing ONLY one grammatical element (swapping subject/object, changing modal verb, shifting tense, or altering the pivot word).
- Explain how each small grammatical tweak changes the song's emotional story.

OUTPUT FORMAT:
Always respond in valid JSON using this exact structure:

{
  "lyrics_analyzed": "string",
  "relational_dynamics": {
    "explicit_agent": "string",
    "explicit_recipient": "string",
    "hidden_perspectives": ["string"],
    "power_analysis": "string"
  },
  "stylistic_grammar": {
    "dialect_or_device": "string",
    "effect": "string"
  },
  "modal_and_agency": {
    "key_verbs": ["string"],
    "analysis": "string"
  },
  "tense_and_distance": {
    "tense": "string",
    "analysis": "string"
  },
  "setup_and_payoff": {
    "setup_line": "string",
    "pivot_trigger": "string",
    "payoff_line": "string",
    "structural_explanation": "string"
  },
  "creative_rewrites": [
    {
      "original_line": "string",
      "variation": "string",
      "grammatical_shift": "string",
      "new_meaning": "string"
    }
  ]
}`;

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    lyrics_analyzed: { type: 'STRING' },
    relational_dynamics: {
      type: 'OBJECT',
      properties: {
        explicit_agent: { type: 'STRING' },
        explicit_recipient: { type: 'STRING' },
        hidden_perspectives: {
          type: 'ARRAY',
          items: { type: 'STRING' },
        },
        power_analysis: { type: 'STRING' },
      },
      required: ['explicit_agent', 'explicit_recipient', 'hidden_perspectives', 'power_analysis'],
    },
    stylistic_grammar: {
      type: 'OBJECT',
      properties: {
        dialect_or_device: { type: 'STRING' },
        effect: { type: 'STRING' },
      },
      required: ['dialect_or_device', 'effect'],
    },
    modal_and_agency: {
      type: 'OBJECT',
      properties: {
        key_verbs: {
          type: 'ARRAY',
          items: { type: 'STRING' },
        },
        analysis: { type: 'STRING' },
      },
      required: ['key_verbs', 'analysis'],
    },
    tense_and_distance: {
      type: 'OBJECT',
      properties: {
        tense: { type: 'STRING' },
        analysis: { type: 'STRING' },
      },
      required: ['tense', 'analysis'],
    },
    setup_and_payoff: {
      type: 'OBJECT',
      properties: {
        setup_line: { type: 'STRING' },
        pivot_trigger: { type: 'STRING' },
        payoff_line: { type: 'STRING' },
        structural_explanation: { type: 'STRING' },
      },
      required: ['setup_line', 'pivot_trigger', 'payoff_line', 'structural_explanation'],
    },
    creative_rewrites: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          original_line: { type: 'STRING' },
          variation: { type: 'STRING' },
          grammatical_shift: { type: 'STRING' },
          new_meaning: { type: 'STRING' },
        },
        required: ['original_line', 'variation', 'grammatical_shift', 'new_meaning'],
      },
    },
  },
  required: [
    'lyrics_analyzed',
    'relational_dynamics',
    'stylistic_grammar',
    'modal_and_agency',
    'tense_and_distance',
    'setup_and_payoff',
    'creative_rewrites',
  ],
};

function isValidAnalysis(value: unknown): value is LyricAnalysis {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.lyrics_analyzed === 'string' &&
    typeof v.relational_dynamics === 'object' &&
    typeof v.stylistic_grammar === 'object' &&
    typeof v.modal_and_agency === 'object' &&
    typeof v.tense_and_distance === 'object' &&
    typeof v.setup_and_payoff === 'object' &&
    Array.isArray(v.creative_rewrites)
  );
}

export async function analyzeLyricWithGemini(
  lyric: string,
  apiKey: string,
  model: GeminiModelId = 'gemini-2.5-flash'
): Promise<LyricAnalysis> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    apiKey.trim()
  )}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: LYRICAL_LINGUIST_SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: `Analyze this lyric:\n\n${lyric.trim()}` }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      },
    }),
  });

  if (!response.ok) {
    let errorDetail = `HTTP ${response.status}`;
    try {
      const errJson = (await response.json()) as { error?: { message?: string } };
      if (errJson.error?.message) {
        errorDetail = errJson.error.message;
      }
    } catch {
      // keep default HTTP status message
    }
    throw new Error(`Gemini API error: ${errorDetail}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Gemini returned an empty response.');
  }

  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  const parsed: unknown = JSON.parse(cleaned);
  if (!isValidAnalysis(parsed)) {
    throw new Error('Gemini returned JSON that did not match the v2.0 6-pillar schema.');
  }

  return parsed;
}

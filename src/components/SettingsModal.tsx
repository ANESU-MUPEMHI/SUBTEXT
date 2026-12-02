import React, { useState } from 'react';
import { Check, Copy, KeyRound, Sparkles, X } from 'lucide-react';
import { LYRICAL_LINGUIST_SYSTEM_PROMPT } from '../engine/geminiAnalyzer';
import type { AnalysisEngineMode, GeminiModelId } from '../types';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  engineMode: AnalysisEngineMode;
  onChangeEngineMode: (mode: AnalysisEngineMode) => void;
  apiKey: string;
  onChangeApiKey: (key: string) => void;
  model: GeminiModelId;
  onChangeModel: (model: GeminiModelId) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  engineMode,
  onChangeEngineMode,
  apiKey,
  onChangeApiKey,
  model,
  onChangeModel,
}) => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  if (!open) return null;

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(LYRICAL_LINGUIST_SYSTEM_PROMPT);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Engine Settings">
      <div className="modal-sheet">
        <div className="modal-header">
          <div>
            <span className="eyebrow-tag">ANALYSIS ENGINE</span>
            <h2 className="modal-title">Gemini AI &amp; Studio Settings</h2>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="field-group">
            <label className="field-label">Active Engine</label>
            <div className="segmented-control">
              <button
                type="button"
                className={`segment-btn ${engineMode === 'studio' ? 'active' : ''}`}
                onClick={() => onChangeEngineMode('studio')}
              >
                <strong>Studio Local Engine</strong>
                <span>Instant · Offline · No key needed</span>
              </button>
              <button
                type="button"
                className={`segment-btn ${engineMode === 'gemini' ? 'active' : ''}`}
                onClick={() => onChangeEngineMode('gemini')}
              >
                <strong>
                  <Sparkles size={13} /> Gemini Live AI
                </strong>
                <span>Deep poetic nuance · Structured JSON</span>
              </button>
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="gemini-api-key">
              <KeyRound size={13} /> Gemini API Key
            </label>
            <input
              id="gemini-api-key"
              type="password"
              className="text-input"
              placeholder="AIza..."
              value={apiKey}
              onChange={(e) => onChangeApiKey(e.target.value)}
              autoComplete="off"
            />
            <p className="field-help">
              Stored locally in your browser&apos;s <code>localStorage</code> and sent directly to Google&apos;s
              Gemini REST API only when Gemini Live AI mode is active.
            </p>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="gemini-model">
              Gemini Model
            </label>
            <select
              id="gemini-model"
              className="text-input"
              value={model}
              onChange={(e) => onChangeModel(e.target.value as GeminiModelId)}
            >
              <option value="gemini-2.5-flash">gemini-2.5-flash (Fast · Recommended)</option>
              <option value="gemini-2.5-pro">gemini-2.5-pro (Deepest Literary Subtext)</option>
            </select>
          </div>

          <div className="prompt-preview-box">
            <div className="prompt-preview-head">
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setShowPrompt((prev) => !prev)}
              >
                {showPrompt
                  ? 'Hide Master System Prompt (v2.0)'
                  : 'Inspect Master System Prompt (v2.0)'}
              </button>
              <button type="button" className="ghost-action-btn" onClick={handleCopyPrompt}>
                {copiedPrompt ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedPrompt ? 'Copied' : 'Copy Prompt'}</span>
              </button>
            </div>
            {showPrompt && <pre className="prompt-pre">{LYRICAL_LINGUIST_SYSTEM_PROMPT}</pre>}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="primary-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

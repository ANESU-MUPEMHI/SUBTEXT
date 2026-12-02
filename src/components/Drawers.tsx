import React, { useState } from 'react';
import { BookMarked, Check, Code2, Copy, Trash2, X } from 'lucide-react';
import type { LyricAnalysis, SavedTake } from '../types';

interface JsonDrawerProps {
  open: boolean;
  onClose: () => void;
  analysis: LyricAnalysis;
}

export const JsonDrawer: React.FC<JsonDrawerProps> = ({ open, onClose, analysis }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const formatted = JSON.stringify(analysis, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="side-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Structured JSON Output"
      >
        <div className="drawer-head">
          <div className="drawer-title-group">
            <Code2 size={17} />
            <div>
              <span className="eyebrow-tag">SCHEMA PAYLOAD</span>
              <h2 className="drawer-title">Structured JSON Output</h2>
            </div>
          </div>
          <div className="drawer-actions">
            <button type="button" className="ghost-action-btn" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy JSON'}</span>
            </button>
            <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close JSON panel">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="drawer-content">
          <pre className="json-code">{formatted}</pre>
        </div>
      </aside>
    </div>
  );
};

interface SongbookDrawerProps {
  open: boolean;
  onClose: () => void;
  takes: SavedTake[];
  onLoadTake: (take: SavedTake) => void;
  onDeleteTake: (id: string) => void;
}

export const SongbookDrawer: React.FC<SongbookDrawerProps> = ({
  open,
  onClose,
  takes,
  onLoadTake,
  onDeleteTake,
}) => {
  if (!open) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="side-drawer" onClick={(e) => e.stopPropagation()} aria-label="Saved Songbook Takes">
        <div className="drawer-head">
          <div className="drawer-title-group">
            <BookMarked size={17} />
            <div>
              <span className="eyebrow-tag">ARCHIVE</span>
              <h2 className="drawer-title">Songbook Takes ({takes.length})</h2>
            </div>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close songbook">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-content">
          {takes.length === 0 ? (
            <div className="empty-songbook">
              <p>No saved takes yet.</p>
              <span>Click &ldquo;Save Take&rdquo; after analyzing a lyric to archive and compare rewrites.</span>
            </div>
          ) : (
            <ul className="takes-list">
              {takes.map((take) => (
                <li key={take.id} className="take-card">
                  <div className="take-meta">
                    <span className={`engine-pill ${take.engine}`}>
                      {take.engine === 'gemini' ? 'Gemini AI' : 'Studio Engine'}
                    </span>
                    <span className="take-date">
                      {new Date(take.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="take-lyric">“{take.analysis.lyrics_analyzed}”</p>
                  <div className="take-submeta">
                    <span>{take.analysis.stylistic_grammar.dialect_or_device}</span>
                  </div>
                  <div className="take-actions">
                    <button
                      type="button"
                      className="ghost-action-btn"
                      onClick={() => {
                        onLoadTake(take);
                        onClose();
                      }}
                    >
                      Open in Studio
                    </button>
                    <button
                      type="button"
                      className="icon-danger-btn"
                      onClick={() => onDeleteTake(take.id)}
                      aria-label="Delete take"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  BookMarked,
  Check,
  Code2,
  Columns2,
  Feather,
  Loader2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { CompareModal } from './components/CompareModal';
import { CreativeSandbox } from './components/CreativeSandbox';
import { JsonDrawer, SongbookDrawer } from './components/Drawers';
import { PerspectiveLedger } from './components/PerspectiveLedger';
import { PillarCards } from './components/PillarCards';
import { SettingsModal } from './components/SettingsModal';
import { analyzeLyricWithGemini } from './engine/geminiAnalyzer';
import { analyzeLyricLocally, PRESET_LYRICS } from './engine/localAnalyzer';
import { buildPerspectiveLedger, recalculateColumnStats } from './engine/perspectiveParser';
import type {
  AnalysisEngineMode,
  GeminiModelId,
  LyricAnalysis,
  PerspectiveSummary,
  SavedTake,
} from './types';

const STORAGE_KEYS = {
  apiKey: 'subtext_gemini_api_key',
  model: 'subtext_gemini_model',
  mode: 'subtext_engine_mode',
  takes: 'subtext_saved_takes',
};

const DEFAULT_LYRIC = PRESET_LYRICS[0].lyric;

function loadStoredTakes(): SavedTake[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.takes);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Filter out any legacy v1.0 takes so v2.0 UI always renders cleanly
    return parsed.filter(
      (t): t is SavedTake =>
        Boolean(t?.analysis?.lyrics_analyzed && t?.analysis?.setup_and_payoff && t?.perspective?.columns)
    );
  } catch {
    return [];
  }
}

export function App() {
  const [lyricInput, setLyricInput] = useState<string>(DEFAULT_LYRIC);
  const [analysis, setAnalysis] = useState<LyricAnalysis>(() => analyzeLyricLocally(DEFAULT_LYRIC));
  const [perspective, setPerspective] = useState<PerspectiveSummary>(() =>
    buildPerspectiveLedger(DEFAULT_LYRIC)
  );

  const [engineMode, setEngineMode] = useState<AnalysisEngineMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.mode);
    return saved === 'gemini' ? 'gemini' : 'studio';
  });
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem(STORAGE_KEYS.apiKey) ?? '');
  const [geminiModel, setGeminiModel] = useState<GeminiModelId>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.model);
    return saved === 'gemini-2.5-pro' ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeEngineUsed, setActiveEngineUsed] = useState<AnalysisEngineMode>('studio');

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [songbookOpen, setSongbookOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [showVerbsCol, setShowVerbsCol] = useState(true);
  const [showNounsCol, setShowNounsCol] = useState(true);

  const [savedTakes, setSavedTakes] = useState<SavedTake[]>(() => loadStoredTakes());
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.apiKey, apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.model, geminiModel);
  }, [geminiModel]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.mode, engineMode);
  }, [engineMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.takes, JSON.stringify(savedTakes));
  }, [savedTakes]);

  // Keep the Subject 1 / Subject 2 Perspective Ledger reactive as the writer types
  useEffect(() => {
    setPerspective(buildPerspectiveLedger(lyricInput));
  }, [lyricInput]);

  const runAnalysis = async (targetLyric: string, forcedMode?: AnalysisEngineMode) => {
    const trimmed = targetLyric.trim();
    if (!trimmed) return;

    const modeToUse = forcedMode ?? engineMode;
    setErrorMsg(null);

    if (modeToUse === 'gemini') {
      if (!apiKey.trim()) {
        setSettingsOpen(true);
        setErrorMsg('Add your Gemini API key in Settings, or switch to the instant Studio Engine.');
        return;
      }

      setIsLoading(true);
      try {
        const result = await analyzeLyricWithGemini(trimmed, apiKey, geminiModel);
        setAnalysis(result);
        setActiveEngineUsed('gemini');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to reach Gemini API.';
        setErrorMsg(msg);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    const localResult = analyzeLyricLocally(trimmed);
    setAnalysis(localResult);
    setActiveEngineUsed('studio');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runAnalysis(lyricInput);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      void runAnalysis(lyricInput);
    }
  };

  const handleSelectPreset = (lyric: string) => {
    setLyricInput(lyric);
    void runAnalysis(lyric);
  };

  const handlePromoteVariation = (variation: string) => {
    setLyricInput(variation);
    void runAnalysis(variation);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMoveTokenNextColumn = (rowId: string, fromColId: string) => {
    setPerspective((prev) => {
      const colIndex = prev.columns.findIndex((c) => c.id === fromColId);
      if (colIndex === -1 || prev.columns.length < 2) return prev;
      const nextCol = prev.columns[(colIndex + 1) % prev.columns.length];

      const nextRows = prev.rows.map((row) => {
        if (row.id !== rowId) return row;
        const moving = row.cells[fromColId];
        if (!moving) return row;
        const displaced = row.cells[nextCol.id];
        return {
          ...row,
          cells: {
            ...row.cells,
            [fromColId]: displaced,
            [nextCol.id]: moving,
          },
        };
      });

      return {
        ...prev,
        rows: nextRows,
        columns: recalculateColumnStats(prev.columns, nextRows),
      };
    });
  };

  const handleRotateColumns = () => {
    setPerspective((prev) => {
      if (prev.columns.length < 2) return prev;
      const rotatedCols = [...prev.columns.slice(1), prev.columns[0]];
      return {
        ...prev,
        columns: recalculateColumnStats(rotatedCols, prev.rows),
      };
    });
  };

  const handleAddSubjectColumn = () => {
    setPerspective((prev) => {
      const nextIdx = prev.columns.length + 1;
      const newCol = {
        id: `sub-manual-${Date.now()}`,
        index: nextIdx,
        key: `manual:${nextIdx}`,
        shortLabel: `Subject ${nextIdx}`,
        roleHint: '(Custom)',
        colorIndex: (nextIdx - 1) % 6,
        anchorCount: 0,
        percentage: 0,
        isManual: true,
      };
      const nextCols = [...prev.columns, newCol];
      return {
        ...prev,
        columns: recalculateColumnStats(nextCols, prev.rows),
      };
    });
  };

  const handleRemoveSubjectColumn = (colId: string) => {
    setPerspective((prev) => {
      if (prev.columns.length <= 2) return prev;
      const remainingCols = prev.columns.filter((c) => c.id !== colId);
      const cleanedRows = prev.rows.map((row) => {
        if (!row.cells[colId]) return row;
        const nextCells = { ...row.cells };
        delete nextCells[colId];
        return { ...row, cells: nextCells };
      });
      return {
        ...prev,
        rows: cleanedRows,
        columns: recalculateColumnStats(remainingCols, cleanedRows),
      };
    });
  };

  const handleSaveTake = () => {
    const newTake: SavedTake = {
      id: `take-${Date.now()}`,
      createdAt: Date.now(),
      engine: activeEngineUsed,
      analysis,
      perspective,
    };
    setSavedTakes((prev) => [newTake, ...prev]);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1600);
  };

  const handleLoadTake = (take: SavedTake) => {
    setLyricInput(take.analysis.lyrics_analyzed);
    setAnalysis(take.analysis);
    setPerspective(take.perspective);
    setActiveEngineUsed(take.engine);
  };

  const handleDeleteTake = (id: string) => {
    setSavedTakes((prev) => prev.filter((t) => t.id !== id));
  };

  const totalMatrixCols =
    1 + (showVerbsCol ? 1 : 0) + (showNounsCol ? 1 : 0) + perspective.columns.length;
  const heroSplitClass =
    totalMatrixCols >= 6 || perspective.rows.length >= 4
      ? 'hero-split full-matrix'
      : totalMatrixCols >= 5
        ? 'hero-split wide-ledger'
        : 'hero-split';

  return (
    <div className="app-shell">
      <div className="paper-grain" aria-hidden="true" />

      <header className="masthead">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <Feather size={18} />
          </div>
          <div>
            <h1 className="brand-wordmark">SUBTEXT</h1>
            <p className="brand-subtitle">Lyrical Linguistics &amp; Songwriting Studio</p>
          </div>
        </div>

        <nav className="masthead-actions" aria-label="Studio Tools">
          <button
            type="button"
            className={`engine-status-pill ${engineMode}`}
            onClick={() => setSettingsOpen(true)}
            title="Configure Gemini API or Studio Engine"
          >
            <span className="status-dot" />
            <span>{engineMode === 'gemini' ? `Gemini · ${geminiModel}` : 'Studio Local Engine'}</span>
            <SlidersHorizontal size={13} />
          </button>

          <button
            type="button"
            className="toolbar-btn"
            onClick={() => setCompareOpen(true)}
            title="Compare two lyric structures side by side"
          >
            <Columns2 size={15} />
            <span>Compare</span>
          </button>

          <button
            type="button"
            className="toolbar-btn"
            onClick={() => setJsonOpen(true)}
            title="Inspect exact JSON output"
          >
            <Code2 size={15} />
            <span>JSON</span>
          </button>

          <button
            type="button"
            className="toolbar-btn"
            onClick={() => setSongbookOpen(true)}
            title="Open saved songwriting takes"
          >
            <BookMarked size={15} />
            <span>Songbook</span>
            {savedTakes.length > 0 && <span className="count-badge">{savedTakes.length}</span>}
          </button>
        </nav>
      </header>

      <main className="studio-workspace">
        {/* Top Asymmetric Split (expands to full-width matrix for multi-line verses & 6+ columns) */}
        <section className={heroSplitClass}>
          <div className="composer-column">
            <form className="composer-card" onSubmit={handleSubmit}>
              <div className="composer-top">
                <div>
                  <span className="eyebrow-tag">DRAFTING DESK</span>
                  <h2 className="panel-title">Input a Lyric Line or Verse</h2>
                </div>
                <span className="kbd-hint">⌘ + Enter to dissect</span>
              </div>

              <textarea
                className="lyric-textarea"
                rows={3}
                value={lyricInput}
                onChange={(e) => setLyricInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a line or verse... e.g. Why won't you stay with me?"
                aria-label="Song lyric input"
              />

              {errorMsg && (
                <div className="error-banner" role="alert">
                  <AlertCircle size={15} />
                  <span>{errorMsg}</span>
                  <button
                    type="button"
                    className="error-fallback-btn"
                    onClick={() => {
                      setEngineMode('studio');
                      void runAnalysis(lyricInput, 'studio');
                    }}
                  >
                    Use Studio Engine
                  </button>
                </div>
              )}

              <div className="composer-footer">
                <div className="composer-meta">
                  <span>
                    {lyricInput.trim() ? lyricInput.trim().split(/\s+/).length : 0} words ·{' '}
                    {lyricInput
                      .split(/\r?\n/)
                      .map((l) => l.trim())
                      .filter(Boolean).length || 0}{' '}
                    {lyricInput.split(/\r?\n/).filter((l) => l.trim()).length === 1 ? 'line' : 'lines'}
                  </span>
                </div>

                <div className="composer-btns">
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={handleSaveTake}
                    disabled={!analysis.lyrics_analyzed}
                  >
                    {justSaved ? <Check size={15} /> : <BookmarkPlus size={15} />}
                    <span>{justSaved ? 'Saved' : 'Save Take'}</span>
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={isLoading || !lyricInput.trim()}
                  >
                    {isLoading ? <Loader2 size={15} className="spin" /> : <Sparkles size={15} />}
                    <span>{isLoading ? 'Analyzing Subtext…' : 'Dissect Lyric'}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Curated Studies Strip */}
            <div className="presets-strip">
              <span className="eyebrow-tag">CURATED GRAMMAR STUDIES</span>
              <div className="presets-list">
                {PRESET_LYRICS.map((preset) => {
                  const isActive =
                    lyricInput.trim().toLowerCase() === preset.lyric.trim().toLowerCase();
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`preset-pill ${isActive ? 'active' : ''}`}
                      onClick={() => handleSelectPreset(preset.lyric)}
                    >
                      <span className="preset-title">{preset.title}</span>
                      <span className="preset-tag">{preset.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="ledger-column">
            <PerspectiveLedger
              perspective={perspective}
              showVerbs={showVerbsCol}
              showNouns={showNounsCol}
              onToggleVerbs={() => setShowVerbsCol((v) => !v)}
              onToggleNouns={() => setShowNounsCol((n) => !n)}
              onMoveTokenNextColumn={handleMoveTokenNextColumn}
              onRotateColumns={handleRotateColumns}
              onAddSubjectColumn={handleAddSubjectColumn}
              onRemoveSubjectColumn={handleRemoveSubjectColumn}
            />
          </div>
        </section>

        {/* Analyzed Lyric Banner */}
        <section className="analysis-stage" aria-live="polite">
          <div className="analyzed-ribbon">
            <div className="analyzed-quote-wrap">
              <span className="eyebrow-tag">
                6-PILLAR LINGUISTIC READING (v2.0) ·{' '}
                {activeEngineUsed === 'gemini' ? `GEMINI (${geminiModel.toUpperCase()})` : 'STUDIO ENGINE'}
              </span>
              <blockquote className="analyzed-headline">“{analysis.lyrics_analyzed}”</blockquote>
            </div>
          </div>

          {/* Pillars 1 - 5 */}
          <PillarCards analysis={analysis} />

          {/* Pillar 6: Creative Rewrite Sandbox */}
          <CreativeSandbox
            currentLyric={analysis.lyrics_analyzed}
            rewrites={analysis.creative_rewrites}
            onPromoteVariation={handlePromoteVariation}
          />
        </section>
      </main>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        engineMode={engineMode}
        onChangeEngineMode={setEngineMode}
        apiKey={apiKey}
        onChangeApiKey={setApiKey}
        model={geminiModel}
        onChangeModel={setGeminiModel}
      />

      <JsonDrawer open={jsonOpen} onClose={() => setJsonOpen(false)} analysis={analysis} />

      <SongbookDrawer
        open={songbookOpen}
        onClose={() => setSongbookOpen(false)}
        takes={savedTakes}
        onLoadTake={handleLoadTake}
        onDeleteTake={handleDeleteTake}
      />

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onOpenInStudio={handleSelectPreset}
      />
    </div>
  );
}

export default App;

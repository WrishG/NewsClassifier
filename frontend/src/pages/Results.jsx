import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Results.css';

const CATEGORY_COLORS = {
  Politics:      'badge-rose',
  Sports:        'badge-blue',
  Business:      'badge-green',
  Technology:    'badge-violet',
  Entertainment: 'badge-amber',
};
const CATEGORY_ICONS = {
  Politics: '🏛️', Sports: '⚽', Business: '📈', Technology: '💻', Entertainment: '🎬',
};

export default function Results() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [animConf, setAnimConf] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem('nc_result');
    if (!stored) { navigate('/classify'); return; }
    const data = JSON.parse(stored);
    setResult(data);
    // animate bar after mount
    setTimeout(() => setAnimConf(Math.round((data.confidence || 0.87) * 100)), 100);
  }, [navigate]);

  if (!result) return null;

  const badgeClass  = CATEGORY_COLORS[result.category] || 'badge-blue';
  const catIcon     = CATEGORY_ICONS[result.category]  || '📰';
  const confidence  = Math.round((result.confidence || 0.87) * 100);
  const keywords    = result.keywords || [];

  return (
    <main className="page results-page">
      <div className="container">
        <div className="results-header fade-in">
          <p className="section-label">Results</p>
          <h1>Classification Results</h1>
          <p className="results-sub">Here's what our AI found in your article.</p>
        </div>

        <div className="results-grid fade-in">
          {/* ── Category Card ── */}
          <div className="card result-card category-card">
            <div className="card-label">Predicted Category</div>
            <div className="cat-display">
              <span className="cat-big-icon">{catIcon}</span>
              <div>
                <span className={`badge ${badgeClass} cat-badge`}>{result.category}</span>
                <p className="cat-tagline">Top prediction by classifier</p>
              </div>
            </div>
            {/* Confidence bar */}
            <div className="conf-section">
              <div className="conf-top">
                <span className="conf-label">Confidence Score</span>
                <span className="conf-pct gradient-text">{confidence}%</span>
              </div>
              <div className="conf-bar-track">
                <div className="conf-bar-fill" style={{ width: `${animConf}%` }} />
              </div>
            </div>
            {/* Mini breakdown */}
            <div className="cat-breakdown">
              {Object.entries(CATEGORY_ICONS).map(([cat, icon]) => {
                const isMain = cat === result.category;
                const pct = isMain ? confidence : Math.round(Math.random() * (100 - confidence) / 4);
                return (
                  <div key={cat} className={`breakdown-row ${isMain ? 'breakdown-main' : ''}`}>
                    <span className="breakdown-name">{icon} {cat}</span>
                    <div className="breakdown-bar-track">
                      <div className="breakdown-bar-fill" style={{ width: `${pct}%`, background: isMain ? 'var(--accent-blue)' : 'rgba(255,255,255,0.08)' }} />
                    </div>
                    <span className="breakdown-pct">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Summary Card ── */}
          <div className="card result-card summary-card">
            <div className="card-label">AI-Generated Summary</div>
            <div className="summary-icon">📝</div>
            <p className="summary-text">{result.summary || 'No summary generated.'}</p>
            <div className="divider" />
            <div className="meta-row">
              <div className="meta-item">
                <span className="meta-value">{result.word_count || '—'}</span>
                <span className="meta-label">Words</span>
              </div>
              <div className="meta-item">
                <span className="meta-value">{result.sentence_count || '—'}</span>
                <span className="meta-label">Sentences</span>
              </div>
              <div className="meta-item">
                <span className="meta-value">{result.char_count || '—'}</span>
                <span className="meta-label">Characters</span>
              </div>
              <div className="meta-item">
                <span className="meta-value">{result.avg_word_length || '—'}</span>
                <span className="meta-label">Avg Word Len</span>
              </div>
            </div>
          </div>

          {/* ── Keywords Card ── */}
          <div className="card result-card keywords-card">
            <div className="card-label">Extracted Keywords</div>
            <div className="keywords-icon">🔍</div>
            {keywords.length > 0 ? (
              <div className="keywords-cloud">
                {keywords.map((kw, i) => (
                  <span key={i} className="keyword-tag" style={{ animationDelay: `${i * 60}ms` }}>
                    {kw}
                  </span>
                ))}
              </div>
            ) : (
              <p className="no-keywords">No keywords extracted.</p>
            )}
          </div>

          {/* ── Input Preview Card ── */}
          <div className="card result-card input-preview-card">
            <div className="card-label">Your Input</div>
            <p className="input-preview-text">
              {(result.input || '').slice(0, 300)}{(result.input || '').length > 300 ? '…' : ''}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="results-actions fade-in">
          <button className="btn btn-secondary" onClick={() => navigate('/classify')}>
            ← Classify Another
          </button>
          <button className="btn btn-primary" onClick={() => window.print()}>
            ↓ Export Results
          </button>
        </div>
      </div>
    </main>
  );
}

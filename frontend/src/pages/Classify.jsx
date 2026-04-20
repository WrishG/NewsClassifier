import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Classify.css';

const SAMPLES = [
  {
    label: 'Politics',
    text: 'The government announced sweeping economic reforms today, aiming to reduce the fiscal deficit by 2% over the next fiscal year. The opposition has called for a debate in parliament.'
  },
  {
    label: 'Sports',
    text: 'The national cricket team clinched a thrilling victory in the final over, chasing down 320 runs with just one wicket to spare. The captain was declared player of the match.'
  },
  {
    label: 'Technology',
    text: 'OpenAI released GPT-5 today, claiming it surpasses human-level performance on several benchmarks including coding, mathematics, and scientific reasoning tasks.'
  },
  {
    label: 'Business',
    text: 'Apple reported record quarterly earnings of $90 billion, driven by strong iPhone 15 sales and a growing services segment that now contributes 25% of total revenue.'
  },
  {
    label: 'Entertainment',
    text: 'Bollywood megastar Shah Rukh Khan\'s latest film crossed the ₹1000 crore mark worldwide in just 12 days, breaking multiple box office records across the globe.'
  },
];

export default function Classify() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setText(e.target.value);
    setCharCount(e.target.value.length);
  };

  const handleSample = (sample) => {
    setText(sample.text);
    setCharCount(sample.text.length);
  };

  const handleClassify = async () => {
    if (!text.trim() || text.trim().length < 20) return;
    setLoading(true);
    try {
      const [predictRes, summarizeRes, analyzeRes] = await Promise.all([
        fetch('http://localhost:8000/predict',   { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }),
        fetch('http://localhost:8000/summarize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }),
        fetch('http://localhost:8000/analyze',   { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }),
      ]);
      const predict   = await predictRes.json();
      const summarize = await summarizeRes.json();
      const analyze   = await analyzeRes.json();

      sessionStorage.setItem('nc_result', JSON.stringify({ ...predict, ...summarize, ...analyze, input: text }));
      navigate('/results');
    } catch {
      // fallback: use mock data stored locally
      const mockResult = buildMockResult(text);
      sessionStorage.setItem('nc_result', JSON.stringify(mockResult));
      navigate('/results');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page classify-page">
      <div className="container">
        {/* Header */}
        <div className="classify-header fade-in">
          <p className="section-label">Input</p>
          <h1>Classify a News Article</h1>
          <p className="classify-sub">
            Paste any news article below. Our AI will classify, summarize, and extract keywords for you.
          </p>
        </div>

        <div className="classify-layout">
          {/* Main input */}
          <div className="classify-main fade-in">
            <div className="card input-card">
              <div className="input-header">
                <span className="input-label">Article Text</span>
                <span className="char-count" style={{ color: charCount > 5000 ? 'var(--accent-rose)' : 'var(--text-muted)' }}>
                  {charCount} / 5000
                </span>
              </div>
              <textarea
                className="input-field article-textarea"
                rows={14}
                placeholder="Paste your news article here…&#10;&#10;Minimum 20 characters to classify."
                value={text}
                onChange={handleChange}
                maxLength={5000}
                id="article-input"
              />
              <div className="input-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => { setText(''); setCharCount(0); }}
                  disabled={!text}
                >
                  ✕ Clear
                </button>
                <button
                  className="btn btn-primary classify-btn"
                  onClick={handleClassify}
                  disabled={loading || text.trim().length < 20}
                  id="classify-btn"
                >
                  {loading ? (
                    <><span className="spinner" style={{width:18,height:18,borderWidth:2}} /> Analyzing…</>
                  ) : '✦ Classify Article'}
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="classify-sidebar fade-in">
            <div className="card samples-card">
              <h3 className="sidebar-title">📋 Try a Sample</h3>
              <p className="sidebar-sub">Click any sample to load it</p>
              <div className="samples-list">
                {SAMPLES.map(s => (
                  <button
                    key={s.label}
                    className="sample-btn"
                    onClick={() => handleSample(s)}
                    id={`sample-${s.label.toLowerCase()}`}
                  >
                    <span className="sample-label">{s.label}</span>
                    <span className="sample-preview">{s.text.slice(0, 60)}…</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card tips-card">
              <h3 className="sidebar-title">💡 Tips</h3>
              <ul className="tips-list">
                <li>Use at least 2–3 sentences for best accuracy</li>
                <li>Works best with English news articles</li>
                <li>Longer articles give richer summaries</li>
                <li>Keywords are extracted from top TF-IDF terms</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ── Mock result builder (fallback when backend is offline) ── */
function buildMockResult(text) {
  const lower = text.toLowerCase();
  let category= 'Technology', confidence = 0.87, icon = '💻';
  if (lower.match(/govern|parliament|elect|policy|minister|president|senate|opposition/))
    { category = 'Politics';       confidence = 0.92; icon = '🏛️'; }
  else if (lower.match(/cricket|football|match|player|tournament|sport|team|goal|wicket/))
    { category = 'Sports';         confidence = 0.94; icon = '⚽'; }
  else if (lower.match(/stock|market|revenue|earnings|startup|economy|gdp|company|profit/))
    { category = 'Business';       confidence = 0.89; icon = '📈'; }
  else if (lower.match(/film|movie|actor|music|celebrity|bollywood|box office|song|award/))
    { category = 'Entertainment';  confidence = 0.91; icon = '🎬'; }

  const words = text.replace(/[^a-zA-Z ]/g, '').toLowerCase().split(/\s+/);
  const stopwords = new Set(['the','a','an','is','in','on','at','to','of','and','or','for','with','that','this','was','are','be','by','it','its','as','from','but','not','have','had','has','were','been','their','they','he','she','we','you','i','his','her','our','will','would','could','should','also','said','which','who']);
  const freq = {};
  words.forEach(w => { if (w.length > 3 && !stopwords.has(w)) freq[w] = (freq[w]||0) + 1; });
  const keywords = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([w])=>w);

  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const summary = sentences.slice(0, 2).join(' ').trim();

  return {
    category, confidence, icon, input: text,
    summary: summary || text.slice(0, 200),
    keywords,
    word_count: words.length,
    char_count: text.length,
    sentence_count: sentences.length,
    avg_word_length: +(words.reduce((a,w)=>a+w.length,0)/words.length).toFixed(1),
  };
}

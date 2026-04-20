import { useNavigate } from 'react-router-dom';
import './Home.css';

const STATS = [
  { value: '95%', label: 'Classification Accuracy', icon: '🎯' },
  { value: '5', label: 'News Categories', icon: '🗂️' },
  { value: '<1s', label: 'Response Time', icon: '⚡' },
  { value: 'BART', label: 'Summarization Model', icon: '🤖' },
];

const CATEGORIES = [
  { name: 'Politics', icon: '🏛️', color: 'badge-rose',   desc: 'Government, elections, policy' },
  { name: 'Sports',   icon: '⚽', color: 'badge-blue',   desc: 'Teams, tournaments, athletes' },
  { name: 'Business', icon: '📈', color: 'badge-green',  desc: 'Markets, economy, startups' },
  { name: 'Tech',     icon: '💻', color: 'badge-violet', desc: 'AI, gadgets, software' },
  { name: 'Entertainment', icon: '🎬', color: 'badge-amber', desc: 'Movies, music, celebrities' },
];

const STEPS = [
  { n: '01', title: 'Paste Article',   desc: 'Paste any news article text into the input form.' },
  { n: '02', title: 'AI Processing',   desc: 'TF-IDF vectorizes the text; classifier picks the category.' },
  { n: '03', title: 'Smart Summary',   desc: 'BART generates a concise abstractive summary.' },
  { n: '04', title: 'See Results',     desc: 'Category, confidence score, summary, and keywords.' },
];

export default function Home() {
  const navigate = useNavigate();
  return (
    <main className="page home-page">
      {/* ── Hero ── */}
      <section className="hero container fade-in">
        <div className="hero-badge">
          <span className="badge badge-blue">🚀 AI-Powered NLP Platform</span>
        </div>
        <h1 className="hero-title">
          Classify News Articles<br />
          <span className="gradient-text">in Seconds</span>
        </h1>
        <p className="hero-sub">
          Paste any news article. Our TF-IDF + ML pipeline categorises it, summarises it with BART, 
          and extracts key topics — all in under a second.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary hero-btn" onClick={() => navigate('/classify')}>
            ✦ Classify an Article
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/about')}>
            Learn How it Works
          </button>
        </div>
        <div className="hero-glow" />
      </section>

      {/* ── Stats ── */}
      <section className="stats-row container">
        {STATS.map(s => (
          <div key={s.label} className="stat-card card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value gradient-text">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Categories ── */}
      <section className="categories-section container">
        <p className="section-label">Coverage</p>
        <h2 className="section-title">5 News Categories</h2>
        <div className="categories-grid">
          {CATEGORIES.map(c => (
            <div key={c.name} className="cat-card card">
              <span className="cat-icon">{c.icon}</span>
              <span className={`badge ${c.color}`}>{c.name}</span>
              <p className="cat-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="how-section container">
        <p className="section-label">Pipeline</p>
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <div key={i} className="step-card card">
              <span className="step-num gradient-text">{s.n}</span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section container">
        <div className="cta-card card">
          <h2>Ready to classify your article?</h2>
          <p>Takes less than 5 seconds. No sign-up required.</p>
          <button className="btn btn-primary" onClick={() => navigate('/classify')}>
            Start Classifying →
          </button>
          <div className="cta-glow" />
        </div>
      </section>
    </main>
  );
}

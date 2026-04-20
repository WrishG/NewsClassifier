import './About.css';

const PIPELINE = [
  { step: '01', icon: '📥', title: 'Input', desc: 'Raw news article text is provided by the user through the web interface.' },
  { step: '02', icon: '🧹', title: 'Preprocessing', desc: 'Text is lowercased, punctuation removed, stopwords filtered using NLTK, and whitespace normalized.' },
  { step: '03', icon: '🔢', title: 'TF-IDF Vectorization', desc: 'Cleaned text is converted to numerical feature vectors using Term Frequency–Inverse Document Frequency.' },
  { step: '04', icon: '🧠', title: 'Classification', desc: 'ML classifier (Logistic Regression / Naive Bayes / SVM) predicts the category with a confidence score.' },
  { step: '05', icon: '📝', title: 'Summarization', desc: 'BART (facebook/bart-large-cnn) generates a concise abstractive summary of the article.' },
  { step: '06', icon: '🔍', title: 'Keyword Extraction', desc: 'Top TF-IDF terms are extracted as representative keywords and metadata.' },
];

const PAPERS = [
  {
    title: 'Text Classification with TF-IDF',
    ref: 'Salton, G. & Buckley, C. (1988). Term-Weighting Approaches in Automatic Text Retrieval.',
    note: 'Foundation of the vectorization approach used in this project.',
    badge: 'badge-blue',
  },
  {
    title: 'BART for Summarization',
    ref: 'Lewis et al. (2020). BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation.',
    note: 'The summarization model backbone — fine-tuned on CNN/DailyMail dataset.',
    badge: 'badge-violet',
  },
  {
    title: 'Naive Bayes Text Classification',
    ref: 'McCallum, A. & Nigam, K. (1998). A Comparison of Event Models for Naive Bayes Text Classification.',
    note: 'Baseline classifier approach explored in this project.',
    badge: 'badge-green',
  },
  {
    title: 'BBC News Dataset',
    ref: 'Greene, D. & Cunningham, P. (2006). Practical Solutions to the Problem of Diagonal Dominance in Kernel Document Clustering.',
    note: 'Primary benchmark dataset used for training and evaluation.',
    badge: 'badge-amber',
  },
  {
    title: 'Support Vector Machines for Text',
    ref: 'Joachims, T. (1998). Text Categorization with Support Vector Machines: Learning with Many Relevant Features.',
    note: 'One of the strongest baselines for news classification tasks.',
    badge: 'badge-rose',
  },
  {
    title: 'Keyword Extraction via TF-IDF',
    ref: 'Ramos, J. (2003). Using TF-IDF to Determine Word Relevance in Document Queries.',
    note: 'Basis for the keyword extraction module.',
    badge: 'badge-cyan',
  },
];

const TECH = [
  { cat: 'Frontend',       items: ['React 18', 'React Router v6', 'Vite', 'Vanilla CSS'] },
  { cat: 'Backend API',    items: ['Python 3.11', 'FastAPI', 'Uvicorn', 'CORS Middleware'] },
  { cat: 'NLP / ML',       items: ['scikit-learn', 'NLTK', 'TF-IDF Vectorizer', 'Logistic Regression'] },
  { cat: 'Summarization',  items: ['HuggingFace Transformers', 'facebook/bart-large-cnn', 'PyTorch'] },
  { cat: 'Data',           items: ['BBC News Dataset', 'Custom scraped articles', 'pandas', 'numpy'] },
];

export default function About() {
  return (
    <main className="page about-page">
      <div className="container">
        {/* Header */}
        <div className="about-header fade-in">
          <p className="section-label">Documentation</p>
          <h1>About & Literature Survey</h1>
          <p className="about-sub">
            A deep dive into the methodology, ML pipeline, and research backing this project.
          </p>
        </div>

        {/* Pipeline */}
        <section className="about-section fade-in">
          <p className="section-label">Architecture</p>
          <h2 className="section-title">ML Pipeline</h2>
          <div className="pipeline-list">
            {PIPELINE.map((p, i) => (
              <div key={i} className="pipeline-item card">
                <div className="pi-left">
                  <span className="pi-icon">{p.icon}</span>
                  <div className="pi-connector" />
                </div>
                <div className="pi-content">
                  <div className="pi-step">Step {p.step}</div>
                  <h3 className="pi-title">{p.title}</h3>
                  <p className="pi-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Literature */}
        <section className="about-section fade-in">
          <p className="section-label">Research</p>
          <h2 className="section-title">Literature Survey</h2>
          <div className="papers-grid">
            {PAPERS.map((p, i) => (
              <div key={i} className="paper-card card">
                <span className={`badge ${p.badge}`} style={{marginBottom: 14}}>📄 Reference {i + 1}</span>
                <h3 className="paper-title">{p.title}</h3>
                <p className="paper-ref">{p.ref}</p>
                <div className="divider" style={{margin: '16px 0'}} />
                <p className="paper-note">💡 {p.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="about-section fade-in">
          <p className="section-label">Stack</p>
          <h2 className="section-title">Technology Stack</h2>
          <div className="tech-grid">
            {TECH.map((t, i) => (
              <div key={i} className="tech-card card">
                <h3 className="tech-cat">{t.cat}</h3>
                <ul className="tech-list">
                  {t.items.map((item, j) => (
                    <li key={j} className="tech-item">
                      <span className="tech-dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation */}
        <section className="about-section fade-in">
          <p className="section-label">Metrics</p>
          <h2 className="section-title">Planned Evaluation</h2>
          <div className="metrics-grid">
            {[
              { metric: 'Accuracy',           target: '≥ 92%', icon: '🎯', desc: 'Correct predictions / total articles' },
              { metric: 'F1 Score (Macro)',    target: '≥ 0.90', icon: '📊', desc: 'Harmonic mean of precision & recall across all classes' },
              { metric: 'ROUGE-1 (Summary)',   target: '≥ 0.42', icon: '📝', desc: 'Overlap of unigrams between generated & reference summaries' },
              { metric: 'ROUGE-L (Summary)',   target: '≥ 0.38', icon: '📉', desc: 'Longest common subsequence-based summary quality score' },
            ].map((m, i) => (
              <div key={i} className="metric-card card">
                <span className="metric-icon">{m.icon}</span>
                <span className="metric-name">{m.metric}</span>
                <span className="metric-target gradient-text">{m.target}</span>
                <p className="metric-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

const STEPS = [
  {
    icon: '🗄️',
    title: 'Data Collection',
    desc: 'Socio-economic data from SECC, Census, and beneficiary records across 23,200 real-world-like entries.',
    tags: ['SECC 2011', 'Census 2011', 'NSS Data']
  },
  {
    icon: '📄',
    title: 'NLP Text Processing',
    desc: 'Natural language descriptions processed via tokenization, TF-IDF vectorization, and scheme-to-profile matching.',
    tags: ['spaCy', 'NLTK', 'TF-IDF']
  },
  {
    icon: '⚙️',
    title: 'Feature Engineering',
    desc: '32 structured features + derived NLP features combined into a unified feature matrix for model training.',
    tags: ['Pandas', 'NumPy', 'Feature Selection']
  },
  {
    icon: '🧠',
    title: 'XGBoost Model',
    desc: 'Gradient-boosted decision trees trained with 150 estimators, optimized via GridSearchCV and 5-fold cross-validation.',
    tags: ['XGBoost', 'GridSearchCV', '5-Fold CV']
  },
  {
    icon: '🔎',
    title: 'Explainability (SHAP)',
    desc: 'SHAP values provide transparent, interpretable explanations for each prediction — showing which features drove eligibility decisions.',
    tags: ['SHAP', 'LIME', 'Interpretability']
  },
]

const MORE_CARDS = [
  {
    icon: '🧠',
    title: 'XGBoost Classification',
    desc: 'Gradient-boosted decision trees trained with 150 estimators, optimized via grid search and 5-fold CV.',
    tag: 'XGBoost, GridSearchCV'
  },
  {
    icon: '📊',
    title: 'Multi-Scheme Matching',
    desc: 'Predicted eligibility scores mapped across 25+ government welfare schemes with confidence levels.',
    tag: 'Multi-label Classification'
  },
  {
    icon: '💬',
    title: 'Result Interpretation',
    desc: 'SHAP-based feature importance and human-readable recommendations for each matched scheme.',
    tag: 'SHAP, LIME'
  },
]

const TECH = ['Python','XGBoost','scikit-learn','spaCy','NLTK','TF-IDF','Pandas','NumPy','SHAP','Flask/FastAPI','React','JavaScript']

export default function Methodology() {
  return (
    <section id="methodology" className="section section-muted">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🏗️ Technical Architecture</div>
          <h2>How It Works</h2>
          <p>End-to-end ML pipeline combining structured data analysis with NLP for comprehensive eligibility prediction.</p>
        </div>

        {/* 5-step pipeline */}
        <div className="steps-grid">
          {STEPS.map((step, i) => (
            <div className="step-card" key={step.title}>
              <div className="step-number">{i + 1}</div>
              <div className="step-icon-wrap">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <div className="step-tags">
                {step.tags.map(t => <span key={t} className="step-tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div style={{
          display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap',
          background:'white', borderRadius:'var(--radius-lg)', padding:'24px 32px',
          boxShadow:'var(--shadow-sm)', border:'1px solid var(--gray-100)', marginBottom:56
        }}>
          {[
            { num:'18,560', label:'Training Samples' },
            { num:'4,640',  label:'Test Samples'     },
            { num:'5-Fold', label:'Cross-Validation'  },
          ].map(s => (
            <div key={s.label} style={{
              flex:1, minWidth:150, textAlign:'center',
              background:'var(--gray-50)', borderRadius:'var(--radius-md)', padding:'18px 24px'
            }}>
              <div style={{fontSize:'1.8rem',fontWeight:800,fontFamily:'var(--font-numeric)',fontVariantNumeric:'tabular-nums',letterSpacing:'-0.02em',lineHeight:1,color:'var(--green-800)'}}>{s.num}</div>
              <div style={{fontSize:'0.82rem',color:'var(--gray-500)',marginTop:4}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* 3 extra cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px,1fr))', gap:24, marginBottom:48 }}>
          {MORE_CARDS.map(c => (
            <div className="card" key={c.title}>
              <div style={{fontSize:'2rem',marginBottom:14}}>{c.icon}</div>
              <h3 style={{marginBottom:10}}>{c.title}</h3>
              <p style={{fontSize:'0.88rem',color:'var(--gray-500)',marginBottom:14}}>{c.desc}</p>
              <span className="card-tag tag-green" style={{fontSize:'0.75rem'}}>{c.tag}</span>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="tech-stack-section">
          <h3>Technology Stack</h3>
          <div className="tech-pills">
            {TECH.map(t => <span key={t} className="tech-pill">{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

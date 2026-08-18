export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="container">
        <div className="hero-content fade-in">
          <div className="hero-badge">🤖 Powered by XGBoost &amp; NLP</div>
          <h1>
            Smart Eligibility<br />
            <span className="highlight">Prediction</span> for<br />
            Welfare Schemes
          </h1>
          <p>
            AI-driven platform that matches rural beneficiaries with government welfare schemes
            using advanced machine learning and natural language processing.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollTo('eligibility')}>
              Check Eligibility →
            </button>
            <button className="btn btn-secondary" onClick={() => scrollTo('methodology')}>
              How It Works
            </button>
          </div>
        </div>

        <div className="hero-stats">
          {[
            { icon: '🛡️', number: '25+',   label: 'Schemes Covered'    },
            { icon: '🧠', number: '94.7%', label: 'Accuracy Rate'      },
            { icon: '👥', number: '10K+',  label: 'Beneficiaries Served'},
          ].map(s => (
            <div className="stat-card" key={s.label}>
              <span className="stat-icon">{s.icon}</span>
              <div>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

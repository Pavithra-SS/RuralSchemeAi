const ICON_MAP = {
  home: '🏠', wheat: '🌾', briefcase: '💼', flame: '🔥',
  banknote: '💳', shield: '🛡️', 'heart-pulse': '💓', heart: '❤️',
  'credit-card': '💳', leaf: '🍃', 'cloud-rain': '🌧️',
  'graduation-cap': '🎓', store: '🏪', users: '👥',
  road: '🛣️', droplets: '💧', zap: '⚡', droplet: '💧',
  coins: '🪙', factory: '🏭', 'trending-up': '📈', baby: '👶',
  'book-open': '📖',
}

function ProbBar({ value }) {
  const pct = Math.round(value * 100)
  const cls = pct >= 70 ? 'prob-high' : pct >= 40 ? 'prob-med' : 'prob-low'
  return <span className={`result-scheme-prob ${cls}`}>{pct}%</span>
}

function ShapBar({ item }) {
  const maxVal = 0.5
  const width = Math.min(Math.abs(item.value) / maxVal * 100, 100)
  return (
    <div className="shap-row">
      <div className="shap-label">{item.feature}</div>
      <div className="shap-bar-wrap">
        <div className={`shap-bar ${item.direction === 'positive' ? 'pos' : 'neg'}`}
          style={{ width: `${width}%` }} />
      </div>
      <div className="shap-val" style={{ color: item.direction === 'positive' ? 'var(--green-700)' : '#ef4444' }}>
        {item.value > 0 ? '+' : ''}{item.value.toFixed(3)}
      </div>
    </div>
  )
}

export default function ResultsModal({ result, onClose }) {
  if (!result) return null

  const eligible = result.overall_eligible
  const topSchemes = result.schemes?.filter(s => s.eligible).slice(0, 6) || []
  const otherSchemes = result.schemes?.filter(s => !s.eligible).slice(0, 4) || []

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">

        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: 4 }}>
              Eligibility Results
            </h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem' }}>
              Beneficiary: <strong>{result.beneficiary_name || 'Unknown'}</strong>
              {result.prediction_id && <span> · Prediction #{result.prediction_id}</span>}
            </p>
          </div>
          <button className="modal-close" id="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {/* Overall Banner */}
          <div className={`eligibility-banner ${eligible ? 'eligible' : 'ineligible'}`}>
            <div className="banner-icon">{eligible ? '✅' : '❌'}</div>
            <div>
              <h3 style={{ color: eligible ? 'var(--green-800)' : '#b91c1c' }}>
                {eligible ? 'Eligible for Government Schemes' : 'May Not Meet Core Eligibility'}
              </h3>
              <p>
                Overall probability: <strong>{Math.round(result.overall_probability * 100)}%</strong>
                {eligible
                  ? ` · Matched ${result.eligible_schemes_count} scheme${result.eligible_schemes_count !== 1 ? 's' : ''}`
                  : ' · Consider reviewing income or BPL classification'}
              </p>
            </div>
          </div>

          {/* Eligible Schemes */}
          {topSchemes.length > 0 && (
            <>
              <h4 style={{ marginBottom: 12, color: 'var(--green-800)' }}>
                ✅ Eligible Schemes ({topSchemes.length})
              </h4>
              <div className="results-schemes-list">
                {topSchemes.map(scheme => (
                  <div className="result-scheme-row" key={scheme.scheme_id}>
                    <div className="result-scheme-icon"
                      style={{ background: (scheme.color || '#d4730a') + '22' }}>
                      {ICON_MAP[scheme.icon] || '📋'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="result-scheme-name">{scheme.scheme_name}</div>
                      <div className="result-scheme-benefit">{scheme.benefit}</div>
                    </div>
                    <ProbBar value={scheme.probability} />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Other Schemes (lower probability) */}
          {otherSchemes.length > 0 && (
            <>
              <h4 style={{ marginBottom: 12, marginTop: 24, color: 'var(--gray-600)' }}>
                ⚠️ Partial / Low Eligibility
              </h4>
              <div className="results-schemes-list">
                {otherSchemes.map(scheme => (
                  <div className="result-scheme-row" key={scheme.scheme_id}
                    style={{ opacity: 0.75, background: 'var(--gray-50)' }}>
                    <div className="result-scheme-icon"
                      style={{ background: '#f3f4f6' }}>
                      {ICON_MAP[scheme.icon] || '📋'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="result-scheme-name">{scheme.scheme_name}</div>
                      <div className="result-scheme-benefit">{scheme.benefit}</div>
                    </div>
                    <ProbBar value={scheme.probability} />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* SHAP Explanation */}
          {result.shap_explanation?.length > 0 && (
            <div className="shap-section">
              <h4>🔎 Key Factors (SHAP Explanation)</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)', marginBottom: 14 }}>
                Features that positively (green) or negatively (red) influenced this prediction.
              </p>
              <div className="shap-bars">
                {result.shap_explanation.map((item, i) => (
                  <ShapBar key={i} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Close */}
          <div style={{ marginTop: 32, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-green" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'

const ICON_MAP = {
  home: '🏠', wheat: '🌾', briefcase: '💼', flame: '🔥',
  banknote: '💳', shield: '🛡️', 'heart-pulse': '💓', heart: '❤️',
  'credit-card': '💳', leaf: '🍃', 'cloud-rain': '🌧️',
  'graduation-cap': '🎓', store: '🏪', users: '👥',
  road: '🛣️', droplets: '💧', zap: '⚡', droplet: '💧',
  coins: '🪙', factory: '🏭', 'trending-up': '📈', baby: '👶',
  'book-open': '📖',
}

const STATIC_SCHEMES = [
  { id:'PM_AWAS_RURAL',    name:'PM Awas Yojana (Rural)',   ministry:'Ministry of Rural Development', benefit:'Housing assistance up to ₹1.2 Lakh', target:'Homeless & kutcha house dwellers (BPL)', icon:'home', color:'#d4730a' },
  { id:'PM_KISAN',         name:'PM Kisan Samman Nidhi',    ministry:'Ministry of Agriculture',       benefit:'₹6,000 per year income support',         target:'Small & marginal farmers with <2 ha land', icon:'wheat', color:'#22c55e' },
  { id:'MGNREGA',          name:'MGNREGA',                  ministry:'Ministry of Rural Development', benefit:'100 days guaranteed employment',          target:'Rural households seeking unskilled work',  icon:'briefcase', color:'#d4730a' },
  { id:'PM_UJJWALA',       name:'PM Ujjwala Yojana',        ministry:'Ministry of Petroleum',         benefit:'Free LPG connection + refills',           target:'BPL families (especially women)',          icon:'flame', color:'#d4730a' },
  { id:'RASHTRIYA_SWASTHYA',name:'Ayushman Bharat (PMJAY)', ministry:'Ministry of Health',            benefit:'₹5 Lakh health cover per family/year',    target:'Bottom 40% vulnerable population',        icon:'heart-pulse', color:'#ef4444' },
  { id:'NATIONAL_SOCIAL_ASSIST', name:'National Social Assistance', ministry:'Ministry of Rural Development', benefit:'Monthly pension ₹200–500', target:'Elderly, widows, disabled (BPL)', icon:'shield', color:'#d4730a' },
  { id:'PM_JAN_DHAN',      name:'PM Jan Dhan Yojana',       ministry:'Ministry of Finance',           benefit:'Zero-balance bank account + insurance',   target:'Unbanked households',                     icon:'banknote', color:'#3b82f6' },
  { id:'PM_SURAKSHA_BIMA', name:'PM Suraksha Bima Yojana',  ministry:'Ministry of Finance',           benefit:'₹2 Lakh accident insurance at ₹12/year',  target:'Bank account holders aged 18–70',         icon:'shield', color:'#8b5cf6' },
  { id:'PRADHAN_MANTRI_MUDRA', name:'PM MUDRA Yojana',      ministry:'Ministry of Finance',           benefit:'Loans ₹50K–₹10L for micro-businesses',    target:'Non-corporate small business owners',     icon:'coins', color:'#ca8a04' },
  { id:'ATAL_PENSION',     name:'Atal Pension Yojana',      ministry:'Ministry of Finance',           benefit:'Guaranteed pension ₹1K–5K/month after 60',target:'Unorganized sector workers aged 18–40',   icon:'trending-up', color:'#0891b2' },
  { id:'DDU_GKY',          name:'DDU-GKY Skill Development',ministry:'Ministry of Rural Development', benefit:'Free skill training + job placement',      target:'Rural youth aged 15–35',                  icon:'graduation-cap', color:'#7c3aed' },
  { id:'ANTYODAYA_ANNA',   name:'Antyodaya Anna Yojana',    ministry:'Ministry of Food',              benefit:'35 kg grain/month at ₹2–3/kg',            target:'Poorest of poor families',                icon:'wheat', color:'#b45309' },
]

export default function Schemes() {
  const [schemes, setSchemes] = useState(STATIC_SCHEMES)
  const [showAll, setShowAll]  = useState(false)

  useEffect(() => {
    fetch('/api/schemes')
      .then(r => r.json())
      .then(d => { if (Array.isArray(d)) setSchemes(d) })
      .catch(() => {})
  }, [])

  const displayed = showAll ? schemes : schemes.slice(0, 6)

  return (
    <section id="schemes" className="section section-light">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🏛️ Government Schemes</div>
          <h2>Covered Welfare Schemes</h2>
          <p>Our model predicts eligibility across these major government welfare programmes tailored for rural and BPL beneficiaries.</p>
        </div>

        <div className="schemes-grid">
          {displayed.map(scheme => (
            <div className="scheme-card" key={scheme.id}>
              <div className="scheme-icon" style={{ background: scheme.color + '22' }}>
                <span style={{ fontSize: '1.4rem' }}>
                  {ICON_MAP[scheme.icon] || '📋'}
                </span>
              </div>
              <h3>{scheme.name}</h3>
              <div className="scheme-ministry">{scheme.ministry}</div>
              <div className="scheme-info">
                <div className="scheme-info-row">
                  <span className="scheme-info-label">Benefit:</span>
                  <span className="scheme-info-value" style={{ color: scheme.color }}>{scheme.benefit}</span>
                </div>
                <div className="scheme-info-row">
                  <span className="scheme-info-label">Target:</span>
                  <span className="scheme-info-value">{scheme.target}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {schemes.length > 6 && (
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button className="btn btn-green" onClick={() => setShowAll(v => !v)}>
              {showAll ? '↑ Show Less' : `View All ${schemes.length} Schemes →`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

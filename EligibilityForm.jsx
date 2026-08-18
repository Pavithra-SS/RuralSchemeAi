import { useState } from 'react'

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal'
]

const TABS = [
  { id: 'personal',    icon: '👤', label: 'Personal Info' },
  { id: 'household',   icon: '🏠', label: 'Household'     },
  { id: 'occupation',  icon: '💼', label: 'Occupation'    },
  { id: 'education',   icon: '🎓', label: 'Education'     },
]

const initialForm = {
  full_name: '', age: '', gender: '', caste: '', state: '', district: '',
  family_size: '', annual_income: '', land_ownership: 'none',
  housing_type: 'semi_pucca', toilet: 'individual', water_source: 'tap',
  occupation: '', employment_type: '', has_ration_card: false,
  ration_card_type: 'none', bank_account: false,
  education: '', disability: false,
}

export default function EligibilityForm({ onResult }) {
  const [activeTab, setActiveTab] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [completed, setCompleted] = useState([false, false, false, false])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const markCompleted = (idx) => {
    setCompleted(c => { const n = [...c]; n[idx] = true; return n })
  }

  const nextTab = () => {
    markCompleted(activeTab)
    setActiveTab(t => Math.min(t + 1, 3))
  }
  const prevTab = () => setActiveTab(t => Math.max(t - 1, 0))

  const handleSubmit = async () => {
    setLoading(true); setError(null)
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: +form.age, family_size: +form.family_size, annual_income: +form.annual_income })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Prediction failed')
      onResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const sel = (key, opts) => (
    <select className="form-select" value={form[key]} onChange={e => update(key, e.target.value)}>
      <option value="">Select...</option>
      {opts.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  )

  const inp = (key, placeholder, type = 'text') => (
    <input className="form-input" type={type} placeholder={placeholder}
      value={form[key]} onChange={e => update(key, e.target.value)} />
  )

  const chk = (key, label) => (
    <label style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}>
      <input type="checkbox" checked={form[key]} onChange={e => update(key, e.target.checked)}
        style={{ width:18, height:18, accentColor:'var(--green-700)' }} />
      <span style={{ fontSize:'0.9rem', fontWeight:500 }}>{label}</span>
    </label>
  )

  return (
    <section id="eligibility" className="section form-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🤖 AI Prediction Engine</div>
          <h2>Check Beneficiary Eligibility</h2>
          <p>Fill in the beneficiary details below. Our XGBoost model with NLP-enhanced features will predict eligibility across multiple welfare schemes.</p>
        </div>

        <div className="form-container">
          {/* Tabs */}
          <div className="form-tabs">
            {TABS.map((tab, i) => (
              <button key={tab.id} id={`tab-${tab.id}`}
                className={`form-tab ${activeTab === i ? 'active' : ''} ${completed[i] && activeTab !== i ? 'completed' : ''}`}
                onClick={() => setActiveTab(i)}>
                <span>{completed[i] && activeTab !== i ? '✓' : tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>

          {/* Personal Info */}
          {activeTab === 0 && (
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Full Name</label>{inp('full_name','Enter full name')}</div>
              <div className="form-group"><label className="form-label">Age</label>{inp('age','e.g. 35','number')}</div>
              <div className="form-group"><label className="form-label">Gender</label>
                {sel('gender',[{v:'Male',l:'Male'},{v:'Female',l:'Female'},{v:'Other',l:'Other'}])}</div>
              <div className="form-group"><label className="form-label">Caste Category</label>
                {sel('caste',[{v:'General',l:'General'},{v:'OBC',l:'OBC'},{v:'SC',l:'SC'},{v:'ST',l:'ST'}])}</div>
              <div className="form-group"><label className="form-label">State</label>
                <select className="form-select" value={form.state} onChange={e => update('state', e.target.value)}>
                  <option value="">Select...</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group"><label className="form-label">District</label>{inp('district','Enter district')}</div>
            </div>
          )}

          {/* Household */}
          {activeTab === 1 && (
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Family Size</label>{inp('family_size','e.g. 5','number')}</div>
              <div className="form-group"><label className="form-label">Annual Household Income (₹)</label>{inp('annual_income','e.g. 80000','number')}</div>
              <div className="form-group"><label className="form-label">Land Ownership</label>
                {sel('land_ownership',[
                  {v:'none',l:'No land'},{v:'landless',l:'Landless labour'},
                  {v:'small',l:'Small (<1 ha)'},{v:'marginal',l:'Marginal (1-2 ha)'},
                  {v:'medium',l:'Medium (2-4 ha)'},{v:'large',l:'Large (>4 ha)'}])}</div>
              <div className="form-group"><label className="form-label">Housing Type</label>
                {sel('housing_type',[{v:'pucca',l:'Pucca'},{v:'semi_pucca',l:'Semi-pucca'},{v:'kutcha',l:'Kutcha'},{v:'temporary',l:'Temporary/Tent'}])}</div>
              <div className="form-group"><label className="form-label">Toilet Facility</label>
                {sel('toilet',[{v:'individual',l:'Individual Toilet'},{v:'shared',l:'Shared Toilet'},{v:'none',l:'Open Defecation'}])}</div>
              <div className="form-group"><label className="form-label">Drinking Water Source</label>
                {sel('water_source',[{v:'tap',l:'Tap Water (piped)'},{v:'borewell',l:'Borewell/Handpump'},{v:'well',l:'Open Well'},{v:'river',l:'River/Pond'},{v:'none',l:'None'}])}</div>
            </div>
          )}

          {/* Occupation */}
          {activeTab === 2 && (
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Primary Occupation</label>
                {sel('occupation',[
                  {v:'farmer',l:'Farmer'},{v:'agricultural_labour',l:'Agricultural Labour'},
                  {v:'self_employed',l:'Self-employed'},{v:'daily_wage',l:'Daily Wage Labour'},
                  {v:'government',l:'Government Employee'},{v:'private',l:'Private Employee'},
                  {v:'unemployed',l:'Unemployed'},{v:'artisan',l:'Artisan/Craftsman'}])}</div>
              <div className="form-group"><label className="form-label">Employment Type</label>
                {sel('employment_type',[
                  {v:'permanent',l:'Permanent'},{v:'casual',l:'Casual Labour'},
                  {v:'seasonal',l:'Seasonal'},{v:'self_employed',l:'Self-employed'},{v:'unemployed',l:'Unemployed'}])}</div>
              <div className="form-group"><label className="form-label">Ration Card Type</label>
                {sel('ration_card_type',[{v:'none',l:'None'},{v:'apl',l:'APL (Above Poverty Line)'},{v:'bpl',l:'BPL (Below Poverty Line)'},{v:'aay',l:'AAY (Antyodaya)'}])}</div>
              <div className="form-group"><label className="form-label">Bank Account Status</label>
                {sel('bank_account',[{v:false,l:'No bank account'},{v:true,l:'Has bank account'}])}</div>
              <div className="form-group full" style={{paddingTop:8}}>
                {chk('has_ration_card','Has Ration Card')}
              </div>
            </div>
          )}

          {/* Education */}
          {activeTab === 3 && (
            <div className="form-grid">
              <div className="form-group"><label className="form-label">Education Level</label>
                {sel('education',[
                  {v:'illiterate',l:'Illiterate'},{v:'primary',l:'Primary (up to 5th)'},
                  {v:'middle',l:'Middle School (8th)'},{v:'high_school',l:'High School (10th/12th)'},
                  {v:'graduate',l:'Graduate'},{v:'post_graduate',l:'Post-Graduate'}])}</div>
              <div className="form-group" style={{justifyContent:'center',paddingTop:28}}>
                {chk('disability','Any Physical / Mental Disability')}
              </div>
            </div>
          )}

          {error && (
            <div style={{background:'#fef2f2',border:'1px solid #fecaca',borderRadius:8,padding:'12px 16px',marginTop:20,color:'#b91c1c',fontSize:'0.9rem'}}>
              ⚠️ {error}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="form-footer">
            <div>
              {activeTab > 0 && (
                <button className="btn btn-secondary" style={{color:'var(--gray-700)',borderColor:'var(--gray-300)'}} onClick={prevTab}>
                  ← Previous
                </button>
              )}
            </div>
            <div className="form-nav-btns">
              {activeTab < 3 ? (
                <button className="btn btn-green" onClick={nextTab}>Next →</button>
              ) : (
                <button id="predict-btn" className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
                  {loading ? '🔄 Predicting...' : '🔍 Predict Eligibility'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

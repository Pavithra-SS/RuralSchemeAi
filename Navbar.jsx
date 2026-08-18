export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo" onClick={e => { e.preventDefault(); scrollTo('home') }}>
          <div className="logo-icon">🧠</div>
          SchemeIQ
        </a>
        <ul className="navbar-nav">
          {[
            { label: 'Home',             id: 'home'          },
            { label: 'Check Eligibility',id: 'eligibility'   },
            { label: 'Model Outputs',    id: 'model-outputs' },
            { label: 'Methodology',      id: 'methodology'   },
            { label: 'Schemes',          id: 'schemes'       },
          ].map(item => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={e => { e.preventDefault(); scrollTo(item.id) }}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

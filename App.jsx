import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import EligibilityForm from './components/EligibilityForm.jsx'
import ModelOutputs from './components/ModelOutputs.jsx'
import Methodology from './components/Methodology.jsx'
import Schemes from './components/Schemes.jsx'
import Footer from './components/Footer.jsx'
import ResultsModal from './components/ResultsModal.jsx'

export default function App() {
  const [result, setResult] = useState(null)

  const handleResult = (data) => {
    setResult(data)
    // Scroll to top when modal opens
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EligibilityForm onResult={handleResult} />
        <ModelOutputs />
        <Methodology />
        <Schemes />
      </main>
      <Footer />
      {result && <ResultsModal result={result} onClose={() => setResult(null)} />}
    </>
  )
}

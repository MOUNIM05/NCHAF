import {useMemo, useState} from 'react'
import {MotionConfig} from 'framer-motion'
import {ArrowUp} from 'lucide-react'
import {ExperienceContext, useMedia} from './hooks/useExperience'
import Header from './components/Header'
import Hero from './components/Hero'
import Story from './components/Story'
import Collection from './components/Collection'
import Technology from './components/Technology'
import Comparison from './components/Comparison'
import Research from './components/Research'
import Business from './components/Business'
import Survey from './components/Survey'
import Vision from './components/Vision'
import Contact from './components/Contact'
import MotionSystem from './components/MotionSystem'

function initialEco() {
  try {
    const saved = localStorage.getItem('nchaf-eco')
    if (saved !== null) return saved === 'true'
  } catch { /* Privacy mode can disable storage. */ }
  return !!navigator.connection?.saveData || (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2)
}

export default function App() {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const mobile = useMedia('(max-width: 760px)')
  const [eco, updateEco] = useState(initialEco)
  const setEco = value => {
    updateEco(value)
    try { localStorage.setItem('nchaf-eco', String(value)) } catch { /* Preference remains usable without storage. */ }
  }
  const experience = useMemo(() => ({eco, setEco, reduced, low: mobile || (navigator.hardwareConcurrency || 8) <= 4}), [eco, reduced, mobile])
  return <ExperienceContext.Provider value={experience}><MotionConfig reducedMotion="user">
    <div className={`experience ${reduced ? 'reduce-motion' : ''} ${eco ? 'eco-mode' : ''}`}>
      <Header/><main id="main"><Hero/><Story/><Collection/><Technology/><Comparison/><Research/><Business/><Survey/><Vision/><Contact/></main>
      <footer className="footer"><div className="container"><div className="footer-top"><a href="#top" className="footer-brand">NCHAF<span className="lime">.</span></a><a href="#top" className="back-to-top" aria-label="Retour en haut"><ArrowUp size={21}/></a></div><div className="footer-bottom"><span>SMART DRYING. REIMAGINED.</span><p>Projet entrepreneurial · Maroc 2026.<br/>Concepts à prototyper. Étude exploratoire et hypothèses distinguées.</p><a href={`${import.meta.env.BASE_URL}etude-nchaf.md`} download>LE DOSSIER DU PROJET ↗</a></div></div></footer>
      <MotionSystem/>
    </div>
  </MotionConfig></ExperienceContext.Provider>
}

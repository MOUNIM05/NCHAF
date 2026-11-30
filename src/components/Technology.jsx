import {useEffect, useRef, useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {useExperience} from '../hooks/useExperience'
import ProductStage from './ProductStage'
import {ScrollTrigger} from './MotionSystem'

const steps = [
  ['Une architecture pensée pour l’air.', 'Le linge est suspendu dans une structure dédiée. La géométrie, l’espacement et les matériaux sont des pistes de conception.'],
  ['L’air se met en mouvement.', 'Les ventilateurs du module supérieur sont mis en évidence. Leur débit, leur consommation et leur bruit devront être mesurés.'],
  ['Un flux autour du linge.', 'Les courbes et particules illustrent une circulation d’air envisagée autour des textiles. Cette visualisation n’est pas une simulation scientifique.'],
  ['Une commande qui s’adapte.', 'Le capteur d’humidité et la commande pourraient adapter la ventilation. La logique de contrôle et l’arrêt restent à développer et à tester.'],
]

export default function Technology() {
  const section = useRef()
  const progress = useRef(0)
  const [step, setStep] = useState(0)
  const {reduced, eco} = useExperience()
  useEffect(() => {
    if (reduced || eco) return
    const trigger = ScrollTrigger.create({trigger: section.current, start: 'top 15%', end: 'bottom 90%', onUpdate: self => {
      progress.current = self.progress
      setStep(Math.min(3, Math.floor(self.progress * 4)))
    }})
    return () => trigger.kill()
  }, [reduced, eco])
  const select = i => {
    if (reduced || eco) { setStep(i); progress.current = (i + 0.5) / 4; return }
    const rect = section.current.getBoundingClientRect()
    const start = window.scrollY + rect.top - innerHeight * 0.15
    const travel = rect.height - innerHeight * 0.75
    window.scrollTo({top: start + travel * ((i + 0.45) / 4), behavior: 'smooth'})
  }
  return <section id="technologie" className="technology-section" ref={section}>
    <div className="technology-sticky container">
      <div className="technology-heading"><span className="eyebrow"><span className="index">04</span> INSIDE THE TECHNOLOGY</span><span className="tech-tag">AIRFLOW SYSTEM / CONCEPT</span></div>
      <div className="technology-layout">
        <div className="technology-copy"><h2>Invisible.<br/><span className="serif lime">Essentiel.</span></h2><p className="tech-intro">L’air, au cœur du changement.</p>
          <div className="tech-steps" aria-label="Étapes du principe de ventilation">{steps.map(([title, text], i) => <div className={i === step ? 'tech-step active' : 'tech-step'} key={title}>
            <button type="button" onClick={() => select(i)} aria-expanded={i === step} aria-controls={`tech-detail-${i}`}><span>0{i + 1}</span><h3>{title}</h3><ArrowUpRight size={16}/></button>
            <p id={`tech-detail-${i}`} hidden={i !== step}>{text}</p>
          </div>)}</div>
        </div>
        <div className="technology-visual"><ProductStage mode="technology" progress={progress} airflow={step >= 2} details={step >= 1}/>
          <div className={`component-callout callout-${step}`}><span className="status-dot"/>{['STRUCTURE & RAILS', 'MODULE DE VENTILATION', 'CIRCULATION CONCEPTUELLE', 'CAPTEUR & COMMANDE'][step]}</div>
          <span className="tech-coordinate">NCHAF ENGINEERING<br/>EXPLORATION — 0{step + 1}</span>
        </div>
      </div>
      <p className="technology-note">Visualisation conceptuelle du principe, sans validation scientifique. La ventilation seule ne retire pas l’humidité de la pièce ; l’aération du logement reste à considérer.</p>
    </div>
  </section>
}

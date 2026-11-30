import {useLayoutEffect, useRef, useState} from 'react'
import {ArrowUpRight, ChevronLeft, ChevronRight, Layers3, Pause, Play, Wind} from 'lucide-react'
import {products} from '../content/project'
import {SectionHead} from './Shared'
import ProductStage from './ProductStage'
import {useExperience} from '../hooks/useExperience'
import {gsap} from './MotionSystem'

export default function Collection() {
  const [index, setIndex] = useState(0)
  const [running, setRunning] = useState(true)
  const [deployed, setDeployed] = useState(true)
  const [details, setDetails] = useState(false)
  const [airflow, setAirflow] = useState(false)
  const copy = useRef()
  const {reduced} = useExperience()
  const p = products[index]
  const choose = i => { setIndex((i + products.length) % products.length); setDeployed(true); setDetails(false) }
  useLayoutEffect(() => {
    if (reduced) return
    const context = gsap.context(() => {
      gsap.fromTo(copy.current, {opacity: 0, y: 12}, {opacity: 1, y: 0, duration: 0.5, ease: 'power2.out'})
    })
    return () => context.revert()
  }, [index, reduced])
  return <section id="produits" className="section collection-section">
    <div className="container">
      <SectionHead index="03" label="THREE DESIGNS. ONE VISION." description="Trois caractères. Trois usages. Explorez les modèles dans leurs moindres détails.">À chaque vie,<br/><span className="serif">son NCHAF.</span></SectionHead>
      <div className="collection-tabs" role="tablist" aria-label="Les trois modèles">
        {products.map((product, i) => <button key={product.id} id={`model-tab-${product.id}`} role="tab" aria-selected={index === i} aria-controls="product-panel" tabIndex={index === i ? 0 : -1}
          onKeyDown={event => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + (event.key === 'ArrowRight' ? 1 : 2)) % 3; choose(next); document.getElementById(`model-tab-${products[next].id}`)?.focus() } }}
          onClick={() => choose(i)} className={index === i ? 'selected' : ''}><span>0{i + 1}</span><strong>{product.label.replace('NCHAF ', '')}</strong><span>{product.tag.split(' · ')[0]}</span><ArrowUpRight size={18}/></button>)}
      </div>
      <div id="product-panel" role="tabpanel" aria-labelledby={`model-tab-${p.id}`} className="product-layout">
        <div className="collection-viewer">
          <div className="viewer-overline"><span>EXPLORATION 3D</span><span>Glissez pour tourner · pincez pour zoomer</span></div>
          <ProductStage key={p.id} variant={p.id} running={running} deployed={deployed} details={details} airflow={airflow}/>
          <div className="viewer-pagination"><span>0{index + 1}<span className="muted"> / 03</span></span><div><button aria-label="Modèle précédent" onClick={() => choose(index - 1)}><ChevronLeft size={18}/></button><button aria-label="Modèle suivant" onClick={() => choose(index + 1)}><ChevronRight size={18}/></button></div></div>
        </div>
        <div className="product-copy" key={p.id} ref={copy}>
          <span className="eyebrow">{p.tag}</span><h3>{p.label.replace('NCHAF ', '')}<span className="lime">.</span></h3>
          <h4>{p.sub}</h4><p>{p.description}</p>
          <dl className="product-specs"><div><dt>POUR QUI</dt><dd>{p.audience}</dd></div><div><dt>LE CONCEPT</dt><dd>{p.features[0]}</dd></div><div><dt>LE PRINCIPE</dt><dd>{p.features[1]}</dd></div></dl>
          <div className="viewer-controls" role="group" aria-label="Explorer les composants">
            <button aria-pressed={deployed} onClick={() => setDeployed(!deployed)}><Layers3 size={16}/>{p.id === 'home' ? deployed ? 'Fermer les portes' : 'Ouvrir les portes' : deployed ? 'Replier le modèle' : 'Déployer le modèle'}</button>
            <button aria-pressed={details} onClick={() => setDetails(!details)}><ArrowUpRight size={16}/>{details ? 'Masquer les détails' : 'Détails des composants'}</button>
            <button aria-pressed={airflow} onClick={() => setAirflow(!airflow)}><Wind size={16}/>{airflow ? 'Masquer le flux d’air' : 'Visualiser le flux d’air'}</button>
            <button aria-pressed={!running} onClick={() => setRunning(!running)}>{running ? <Pause size={16}/> : <Play size={16}/>}Ventilateurs : {running ? 'actifs' : 'en pause'}</button>
          </div>
          {details && <div className="component-details" role="status"><b>À L’INTÉRIEUR DU CONCEPT</b><ul>{p.features.slice(2).map(feature => <li key={feature}>{feature}</li>)}<li>{p.id === 'home' ? 'Portes transparentes, rails et double ventilation supérieure.' : p.id === 'go' ? 'Coque, rabat articulé et structure repliable ; cinématique à valider.' : 'Pieds croisés, axes d’articulation et module de ventilation visible.'}</li></ul></div>}
          <a className="text-link" href="#comparaison">Comparer les trois modèles <ArrowUpRight size={16}/></a>
        </div>
      </div>
      <p className="concept-note"><span>DESIGN EXPLORATION</span> Modèles 3D conceptuels. Déploiements illustratifs ; dimensions, mécanismes, performances, alimentation et sécurité à valider par prototypage et essais.</p>
    </div>
  </section>
}

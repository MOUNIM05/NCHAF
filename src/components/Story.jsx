import {ArrowDownRight, CloudRain, Droplets, Maximize2} from 'lucide-react'
import {ArrowLink, SectionHead} from './Shared'

export default function Story() {
  return <>
    <section id="probleme" className="section problem-section">
      <div className="container">
        <SectionHead index="01" label="THE PROBLEM" description="Un balcon absent. Une pièce encombrée. Une météo incertaine. Des contraintes de séchage que nous souhaitons comprendre auprès des ménages marocains.">Le linge attend.<br/><span className="muted">Votre vie, moins.</span></SectionHead>
        <div className="problem-composition">
          <div className="problem-art" aria-hidden="true"><span className="laundry-line"/>{[0, 1, 2, 3, 4].map(i => <div key={i} className={`hanging-shirt shirt-${i}`}><span/></div>)}<div className="problem-art-label"><span>LE QUOTIDIEN, EN SUSPENS.</span><ArrowDownRight size={25}/></div></div>
          <div className="problem-list">
            {[[CloudRain, '01', 'Quand la météo décide.', 'Le séchage extérieur dépend des saisons et de l’accès à un balcon ou une terrasse.'], [Maximize2, '02', 'Quand l’espace se fait rare.', 'Un étendoir occupe une partie du logement. Les petits espaces demandent d’autres formats.'], [Droplets, '03', 'Quand l’air circule peu.', 'Humidité et attente peuvent compliquer les lessives. Leur fréquence reste à mesurer sur le terrain.']].map(([Icon, n, title, text]) => <div className="problem-row" key={n} data-reveal><span>{n}</span><Icon size={21}/><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </div>
      </div>
    </section>
    <section id="solution" className="solution-section">
      <div className="container solution-grid">
        <span className="eyebrow" data-reveal><span className="index">02</span> THE SOLUTION</span>
        <div data-reveal><h2>Et si l’on changeait<br/><span>la façon de sécher ?</span></h2><div className="solution-bottom"><p>Une structure adaptée à votre espace. Une circulation d’air assistée. Un contrôle par l’humidité à développer. Une idée simple, déclinée en trois expériences.</p><ArrowLink href="#produits">Rencontrer NCHAF</ArrowLink></div></div>
      </div>
    </section>
  </>
}

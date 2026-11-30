import {lazy, Suspense, useRef, useState} from 'react'
import {ArrowUpRight, Download} from 'lucide-react'
import {cities, pestel, products, swot} from '../content/project'
import {useVisibility} from '../hooks/useExperience'
import {SectionHead} from './Shared'

const MarketCharts = lazy(() => import('./MarketCharts'))
const tabs = ['La demande', 'Segmentation', 'Concurrence', 'PESTEL', 'SWOT', 'Porter', 'Faisabilité']
const porter = [
  ['Rivalité entre les offres', 'Appréciation exploratoire : moyenne à forte. Plusieurs solutions de séchage répondent déjà à une partie du besoin.'],
  ['Pouvoir des clients', 'Appréciation exploratoire : élevé. Les utilisateurs peuvent comparer les prix ou conserver leur équipement.'],
  ['Produits de substitution', 'Étendoir, balcon ou terrasse, étendoir chauffant et sèche-linge constituent des alternatives.'],
  ['Nouveaux entrants', 'Appréciation exploratoire : modérée. La différenciation devra s’appuyer sur l’utilité démontrée, la qualité, la conformité et le service.'],
  ['Pouvoir des fournisseurs', 'À évaluer : disponibilité, prix et fiabilité des ventilateurs, capteurs et composants.'],
]

function ResearchContent({tab}) {
  if (tab === 0) return <div className="research-demand"><h3>Comprendre avant de promettre.</h3><p>Mesurer la fréquence et l’intensité des difficultés de séchage, identifier les usages, puis confronter l’intérêt déclaré aux essais du produit et à la décision d’achat.</p><ol><li>Observer la méthode actuelle, l’attente, l’espace, l’humidité et la météo.</li><li>Comparer l’intérêt pour HOME, GO, CLASSIC+ ou aucun modèle.</li><li>Évaluer le prix acceptable et les objections : bruit, consommation et rangement.</li><li>Analyser selon le logement, la ville, la taille du foyer et le budget.</li></ol><span className="research-footnote">300 questionnaires et 12 entretiens à réaliser. Échantillon exploratoire non représentatif. Aucun taux d’intérêt ni volume de clients estimé.</span></div>
  if (tab === 1) return <div className="research-rows">{products.map((p, i) => <div key={p.id}><span>0{i + 1}</span><div><h3>{p.audience}</h3><p>{p.id === 'home' ? 'Besoin à explorer : organiser un espace régulier pour les lessives fréquentes.' : p.id === 'go' ? 'Besoin à explorer : sécher, ranger et transporter dans un espace limité ou temporaire.' : 'Besoin à explorer : conserver les habitudes de l’étendoir avec un budget maîtrisé.'}</p></div><b>{p.label}</b></div>)}<p className="fine">Profils hypothétiques. Une même personne peut être intéressée par plusieurs modèles. Le choix du segment prioritaire dépendra du terrain.</p></div>
  if (tab === 2) return <div className="research-rows">{[
    ['Étendoir classique', 'Simple, économique et sans consommation électrique. Quel gain de l’assistance justifierait le prix de NCHAF ?'],
    ['Balcon ou terrasse', 'Un espace extérieur, lorsqu’il est disponible. Quand une solution intérieure apporte-t-elle une utilité ?'],
    ['Étendoir chauffant', 'Assistance électrique au séchage. Comparer efficacité, consommation, sécurité et prix réels au Maroc.'],
    ['Sèche-linge', 'Séchage mécanisé. Examiner les besoins liés au budget, à l’espace et à l’installation.'],
  ].map(([title, text], i) => <div key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={18}/></div>)}</div>
  if (tab === 3) return <div className="pestel-list">{pestel.map(([letter, name, desc]) => <div key={name}><span>{letter}</span><h3>{name}</h3><p>{desc}</p></div>)}</div>
  if (tab === 4) return <div className="swot-layout">{swot.map(([title, text], i) => <div key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
  if (tab === 5) return <div className="research-rows">{porter.map(([title, text], i) => <div key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
  return <div className="research-rows">{[
    ['Technique', 'Prototyper les trois structures ; mesurer temps de séchage, consommation, bruit, stabilité, capacité et circulation de l’air. Définir l’alimentation et la logique de commande.'],
    ['Économique', 'Obtenir des devis par modèle, intégrer assemblage, transport, conformité, garantie, distribution, retours et SAV. Confronter le coût complet à la disposition à payer.'],
    ['Usage et durabilité', 'Tester installation, pliage, rangement, entretien, réparabilité et acceptabilité du produit. Définir les seuils de réussite avant les essais.'],
    ['Industrialisation', 'Étudier les exigences de sécurité et de conformité, les fournisseurs et la fabrication locale. Une pré-série et des essais précèdent tout lancement pilote.'],
  ].map(([title, text], i) => <div key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
}

export default function Research() {
  const [tab, setTab] = useState(0)
  const chartRef = useRef()
  const {visited} = useVisibility(chartRef, '300px')
  return <section id="marche" className="section research-section"><div className="container">
    <SectionHead index="06" label="MARKET OPPORTUNITY" description="Une ambition ancrée au Maroc. Une démarche qui commence par l’écoute, les faits et la validation terrain.">Une intuition.<br/><span className="serif">Puis, des preuves.</span></SectionHead>
    <div className="market-metrics" data-reveal><div><strong>9,28<span>M</span></strong><h3>Ménages au Maroc</h3><a href="https://www.hcp.ma/Recensement-general-RGPH_r518.html" target="_blank" rel="noreferrer">HCP · RGPH 2024, arrondi <ArrowUpRight size={12}/></a></div><div><strong>62,8<span>%</span></strong><h3>Population urbaine</h3><span>HCP · RGPH 2024</span></div><div><strong>06</strong><h3>Villes à explorer</h3><span>Périmètre choisi pour l’étude</span></div><div><strong>300</strong><h3>Questionnaires visés</h3><span>Objectif de collecte, pas résultat</span></div></div>
    <div className="research-chart-wrap" ref={chartRef}>{visited ? <Suspense fallback={<div className="chart-placeholder">Préparation du plan de collecte…</div>}><MarketCharts/></Suspense> : <div className="chart-placeholder">Plan de collecte sur six villes</div>}</div>
    <details className="data-table-details"><summary>Consulter les données du graphique</summary><div className="table-scroller"><table><caption>Répartition proposée, aucune collecte effectuée</caption><thead><tr><th scope="col">Ville</th><th scope="col">Questionnaires visés</th><th scope="col">Angle d’exploration</th></tr></thead><tbody>{cities.map(c => <tr key={c.name}><th scope="row">{c.name}</th><td>{c.n}</td><td>{c.reason}</td></tr>)}</tbody><tfoot><tr><th scope="row">Total</th><td>300</td><td>12 entretiens complémentaires prévus</td></tr></tfoot></table></div></details>
    <p className="concept-note"><span>LECTURE DES DONNÉES</span> Les ménages et l’urbanisation décrivent le contexte démographique, pas la demande pour NCHAF. Les quotas d’enquête ne représentent pas la population des villes.</p>
    <div id="strategie" className="research-dossier">
      <div className="dossier-heading"><div><span className="eyebrow">LE DOSSIER STRATÉGIQUE</span><h3>L’ambition à l’épreuve du réel.</h3></div><a className="text-link" href={`${import.meta.env.BASE_URL}etude-nchaf.md`} download><Download size={16}/> Dossier académique complet</a></div>
      <div className="research-tabs" role="tablist" aria-label="Analyses de l’étude">{tabs.map((label, i) => <button key={label} id={`research-tab-${i}`} role="tab" aria-selected={tab === i} aria-controls="research-content" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
        event.preventDefault()
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 6 : (tab + (event.key === 'ArrowRight' ? 1 : 6)) % 7
        setTab(next); document.getElementById(`research-tab-${next}`)?.focus()
      }}>{label}</button>)}</div>
      <div className="research-content" id="research-content" role="tabpanel" aria-labelledby={`research-tab-${tab}`}><ResearchContent tab={tab}/></div>
      <p className="fine">Analyses exploratoires à réviser après enquête, devis et essais. Les notations qualitatives de Porter sont des appréciations de travail.</p>
    </div>
  </div></section>
}

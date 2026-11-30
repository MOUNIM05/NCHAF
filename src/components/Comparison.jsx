import {useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {comparison, products} from '../content/project'
import {SectionHead} from './Shared'

export default function Comparison() {
  const [chosen, setChosen] = useState('home')
  return <section id="comparaison" className="section comparison-section"><div className="container">
    <SectionHead index="05" label="FIND YOUR EVERYDAY" description="Une même intention. Des réponses différentes. Sélectionnez un modèle pour mettre son positionnement en perspective.">Trois formats.<br/><span className="muted">Le vôtre, à découvrir.</span></SectionHead>
    <div className="comparison-selector" role="group" aria-label="Mettre un modèle en évidence">{products.map(p => <button key={p.id} aria-pressed={chosen === p.id} className={chosen === p.id ? 'selected' : ''} onClick={() => setChosen(p.id)}><p.icon size={18}/>{p.label}<ArrowUpRight size={16}/></button>)}</div>
    <div className="table-scroller" tabIndex={0} role="region" aria-label="Comparaison détaillée des produits"><table className="comparison-table"><thead><tr><th scope="col">LE DESIGN<br/>AU SERVICE DE L’USAGE</th>{products.map(p => <th key={p.id} scope="col" className={chosen === p.id ? 'highlighted' : ''}>{p.label}</th>)}</tr></thead><tbody>{comparison.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, i) => <td key={i} className={chosen === products[i].id ? 'highlighted' : ''}>{value}</td>)}</tr>)}</tbody></table></div>
    <p className="fine">Aucun prix commercial ni performance de séchage ne sont annoncés à ce stade. Les trois produits sont des concepts à prototyper.</p>
  </div></section>
}

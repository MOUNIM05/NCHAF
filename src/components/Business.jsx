import {useState} from 'react'
import {products} from '../content/project'

const money = value => `${Math.round(value).toLocaleString('fr-FR')} DH`

export default function Business() {
  const [variant, setVariant] = useState('classic')
  const [cost, setCost] = useState(450)
  const [price, setPrice] = useState(799)
  const [quantity, setQuantity] = useState(100)
  const revenue = price * quantity
  const margin = (price - cost) * quantity
  return <section id="business" className="section business-section"><div className="container">
    <div className="business-heading"><span className="eyebrow">ÉTUDE ÉCONOMIQUE / SCÉNARIOS</span><h2>Explorer l’équation.</h2><p>Faites varier les hypothèses. Observez leurs effets. Chaque valeur de départ est illustrative, sans devis ni prix de vente validé.</p></div>
    <div className="business-layout"><div className="simulator-inputs"><label className="select-field" htmlFor="scenario-model">MODÈLE ÉTUDIÉ<select id="scenario-model" value={variant} onChange={event => setVariant(event.target.value)}>{products.map(p => <option value={p.id} key={p.id}>{p.label}</option>)}</select></label>
      {[
        ['Coût unitaire supposé', cost, setCost, 200, 1000, 1],
        ['Prix de vente supposé', price, setPrice, 350, 1800, 1],
        ['Unités vendues (scénario)', quantity, setQuantity, 10, 500, 10],
      ].map(([label, value, setter, min, max, step]) => <label className="range-field" key={label}><span>{label}<output>{label.includes('Unités') ? value : money(value)}</output></span><input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={event => setter(Number(event.target.value))}/><span className="range-bounds"><span>{min}</span><span>{max}</span></span></label>)}
      <p className="fine">La sélection du modèle contextualise le scénario. Les hypothèses sont identiques faute de devis propres à chaque produit.</p>
    </div><div className="simulation-results" aria-live="polite" aria-atomic="true"><span className="eyebrow">PROJECTION ILLUSTRATIVE · {products.find(p => p.id === variant).label}</span><div><span>CHIFFRE D’AFFAIRES HYPOTHÉTIQUE</span><strong>{money(revenue)}</strong></div><div><span>MARGE BRUTE HYPOTHÉTIQUE</span><strong className={margin < 0 ? 'negative' : 'lime'}>{money(margin)}</strong></div><div className="margin-rate"><span>PART DE MARGE BRUTE DANS LES VENTES</span><b className={margin < 0 ? 'negative' : ''}>{((price - cost) / price * 100).toFixed(1).replace('.', ',')} %</b></div><div className="financial-bar" role="img" aria-label={`Coût des produits : ${money(cost * quantity)}, marge brute : ${money(margin)}`}><span style={{width: `${Math.min(100, cost / price * 100)}%`}}/><span/></div><div className="bar-legend"><span>Coût des produits</span><span>{margin < 0 ? 'Marge brute négative' : 'Marge brute'}</span></div><p>La marge brute n’est pas le bénéfice net. Frais fixes, taxes, marketing, retours, transport, commissions et SAV restent à déduire.</p></div></div>
    <div className="marketing-mix">{[['PRODUIT', 'Trois formats, un premier modèle à choisir après validation.'], ['PRIX', 'À déterminer après devis et enquête de disposition à payer.'], ['DISTRIBUTION', 'Vente en ligne, magasins et démonstrations pilotes.'], ['PROMOTION', 'Essais mesurés, vidéos produit et retours utilisateurs vérifiés.']].map(([title, text], i) => <div key={title}><span>0{i + 1} / MARKETING MIX</span><h3>{title}</h3><p>{text}</p></div>)}</div>
    <p className="concept-note"><span>COÛTS À CHIFFRER</span> Structure, ventilation, capteur, électronique, alimentation, assemblage, emballage, transport, garantie et conformité. Chaque modèle nécessite son propre devis.</p>
  </div></section>
}

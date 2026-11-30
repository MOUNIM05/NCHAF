import {ArrowUpRight} from 'lucide-react'

const stages = [
  ['Écouter.', 'ÉTUDE TERRAIN', 'Questionnaires, entretiens, benchmark des prix réels et segmentation.'],
  ['Construire.', 'PROTOTYPES DES TROIS MODÈLES', 'Concevoir HOME, GO et CLASSIC+. Mesurer stabilité, consommation, bruit et temps de séchage.'],
  ['Éprouver.', 'TESTS UTILISATEURS', 'Observer l’installation, le séchage et le rangement. Améliorer l’ergonomie à partir des usages.'],
  ['Affiner.', 'PRÉ-SÉRIE & DEVIS', 'Chiffrer les coûts réels, préparer la conformité, la garantie et le service après-vente.'],
  ['Avancer.', 'LANCEMENT PILOTE', 'Choisir le modèle le mieux validé, puis élargir la gamme selon les résultats.'],
]

export default function Vision() {
  return <section id="roadmap" className="section vision-section"><div className="container">
    <div className="vision-intro" data-reveal><span className="eyebrow"><span className="index">07</span> THE VISION</span><h2>Un quotidien plus simple.<br/><span className="serif">Un avenir à construire.</span></h2><p>Le concept ouvre une voie. Les preuves décideront de la suite. Notre ambition : faire converger un besoin confirmé, une efficacité mesurée et un prix acceptable.</p></div>
    <div className="roadmap">{stages.map(([verb, title, text], i) => <div className="roadmap-row" key={title} data-reveal><span>0{i + 1}</span><h3>{verb}</h3><div><h4>{title}</h4><p>{text}</p></div><ArrowUpRight size={23}/></div>)}</div>
    <div className="vision-bottom"><p>Aucun calendrier de production confirmé. La sécurité, la fiabilité, la réparabilité et le coût complet guideront le développement.</p><div><a href="https://www.hcp.ma/Recensement-general-RGPH_r518.html" target="_blank" rel="noreferrer">HCP · RGPH 2024 <ArrowUpRight size={13}/></a><a href="https://www.mcinet.gov.ma/fr/content/protection-du-consommateur" target="_blank" rel="noreferrer">Protection du consommateur <ArrowUpRight size={13}/></a><a href="https://www.imanor.gov.ma/" target="_blank" rel="noreferrer">IMANOR · Normes <ArrowUpRight size={13}/></a></div></div>
  </div></section>
}

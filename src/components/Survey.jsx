import {useState} from 'react'
import {ArrowLeft, ArrowUpRight, Check} from 'lucide-react'
import {questions} from '../content/project'

export default function Survey() {
  const [answers, setAnswers] = useState([])
  const [index, setIndex] = useState(0)
  const done = index === questions.length
  return <section id="enquete" className="section survey-section"><div className="container survey-layout">
    <div className="survey-copy"><span className="eyebrow">FIELD RESEARCH / DÉMONSTRATION</span><h2>La prochaine étape,<br/><span className="serif">c’est vous.</span></h2><p>Le terrain guidera le premier produit. Ce mini-questionnaire illustre les questions de l’étude ; vos réponses restent dans cette page et ne sont ni enregistrées ni envoyées.</p><div className="survey-method"><strong>300 <span>questionnaires</span></strong><strong>12 <span>entretiens</span></strong><span>6 villes · diversité des logements et des profils.<br/>Échantillon exploratoire non représentatif.</span></div></div>
    <div className="survey-panel"><div className="survey-heading"><span>QUESTIONNAIRE EXPLORATOIRE</span><span>{String(Math.min(index + 1, 5)).padStart(2, '0')} / 05</span></div>
      {done ? <div className="survey-complete" role="status"><Check size={35}/><h3>Démo terminée.</h3><p>Merci pour votre exploration. Aucune réponse n’a été collectée. L’enquête réelle nécessitera un formulaire et une collecte structurée.</p><button className="text-link" onClick={() => { setAnswers([]); setIndex(0) }}>Recommencer <ArrowUpRight size={17}/></button></div> : <><h3>{questions[index].q}</h3><div className="survey-answers">{questions[index].a.map(answer => <button key={answer} onClick={() => { setAnswers(previous => [...previous.slice(0, index), answer]); setIndex(index + 1) }}>{answer}<ArrowUpRight size={16}/></button>)}</div></>}
      <div className="survey-progress" role="progressbar" aria-label="Progression du questionnaire" aria-valuemin={0} aria-valuemax={5} aria-valuenow={index}><span style={{width: `${index / 5 * 100}%`}}/></div>
      {index > 0 && !done && <button className="survey-back text-link" onClick={() => setIndex(index - 1)}><ArrowLeft size={14}/> Question précédente</button>}
    </div>
  </div></section>
}

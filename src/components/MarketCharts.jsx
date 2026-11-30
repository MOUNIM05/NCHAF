import {useState} from 'react'
import {Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts'
import {cities} from '../content/project'
import {useExperience} from '../hooks/useExperience'

const colors = ['#b8f36b', '#1e6b50', '#6f9d8e', '#bfc4a9', '#8a9e76', '#c4a782']
const tooltipStyle = {background: 'var(--surface)', border: '1px solid var(--emerald)', borderRadius: 0, color: 'var(--warm-white)', fontSize: 12}

export default function MarketCharts() {
  const [view, setView] = useState('bar')
  const [selected, setSelected] = useState(0)
  const {reduced, eco} = useExperience()
  const animate = !reduced && !eco
  return <div className="market-chart-layout">
    <div className="market-chart">
      <div className="chart-heading"><span>PLAN DE COLLECTE / 300 QUESTIONNAIRES</span><div role="group" aria-label="Type de graphique"><button aria-pressed={view === 'bar'} onClick={() => setView('bar')}>Barres</button><button aria-pressed={view === 'circle'} onClick={() => setView('circle')}>Répartition</button></div></div>
      <div className="chart-canvas" role="img" aria-label="Objectifs par ville : Casablanca 75, Rabat 50, Tanger 50, Marrakech 50, Fès 40, Agadir 35. Il ne s’agit pas de résultats d’enquête.">
        <ResponsiveContainer width="100%" height={330} minWidth={0}>
          {view === 'bar' ? <BarChart data={cities} layout="vertical" margin={{top: 12, right: 30, bottom: 8, left: 0}}>
            <CartesianGrid horizontal={false} stroke="#f7f6f012" strokeDasharray="2 7"/>
            <XAxis type="number" domain={[0, 80]} tick={{fill: '#8d968a', fontSize: 10}} axisLine={false} tickLine={false}/>
            <YAxis type="category" dataKey="name" width={92} tick={{fill: 'var(--warm-white)', fontSize: 12}} axisLine={false} tickLine={false}/>
            <Tooltip cursor={{fill: '#f7f6f004'}} contentStyle={tooltipStyle} formatter={value => [value, 'Réponses visées']}/>
            <Bar dataKey="n" isAnimationActive={animate} animationDuration={1000} barSize={17} onClick={(_, index) => setSelected(index)}>
              {cities.map((city, i) => <Cell key={city.name} fill={i === selected ? '#b8f36b' : '#1e6b50'} cursor="pointer"/>)}
            </Bar>
          </BarChart> : <PieChart><Pie data={cities} dataKey="n" nameKey="name" innerRadius={87} outerRadius={130} paddingAngle={3} stroke="none" isAnimationActive={animate} onClick={(_, index) => setSelected(index)}>{cities.map((city, i) => <Cell key={city.name} fill={colors[i]} opacity={selected === i ? 1 : 0.55} cursor="pointer"/>)}</Pie><Tooltip contentStyle={tooltipStyle} formatter={value => [value, 'Réponses visées']}/></PieChart>}
        </ResponsiveContainer>
      </div>
      <div className="chart-city-selector" role="group" aria-label="Explorer une ville">{cities.map((city, i) => <button key={city.name} aria-pressed={selected === i} onClick={() => setSelected(i)}><i style={{background: colors[i]}}/>{city.name}<span>{city.n}</span></button>)}</div>
    </div>
    <div className="city-detail" aria-live="polite"><span className="eyebrow">FOCUS TERRAIN / 0{selected + 1}</span><h3>{cities[selected].name}<span className="lime">.</span></h3><strong>{cities[selected].n}<small> QUESTIONNAIRES VISÉS</small></strong><p>{cities[selected].reason}.</p><div className="city-detail-note">Objectif de collecte exploratoire.<br/>Aucun résultat terrain disponible.</div></div>
  </div>
}

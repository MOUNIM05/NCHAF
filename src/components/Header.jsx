import {useEffect, useRef, useState} from 'react'
import {Menu, X} from 'lucide-react'
import {useExperience} from '../hooks/useExperience'
import {ScrollTrigger} from './MotionSystem'

const links = [['produits', 'La collection'], ['technologie', 'La technologie'], ['marche', 'L’étude'], ['contact', 'Contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const {eco, setEco} = useExperience()
  const progress = useRef()
  useEffect(() => {
    const trigger = ScrollTrigger.create({start: 0, end: 'max', onUpdate: self => {
      if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`
    }})
    return () => trigger.kill()
  }, [])
  useEffect(() => {
    if (!open) return
    const close = event => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])
  return <>
    <a className="skip-link" href="#main">Aller au contenu</a>
    <header className="header">
      <a href="#top" className="logo" aria-label="NCHAF, accueil"><span className="brand-symbol" aria-hidden="true"><i/><i/><i/></span>NCHAF<span className="lime">.</span></a>
      <nav id="main-navigation" aria-label="Navigation principale" className={open ? 'navigation is-open' : 'navigation'}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="eco-toggle" type="button" aria-pressed={eco} title={eco ? 'Activer la présentation 3D' : 'Passer aux visuels en mode éco'} onClick={() => setEco(!eco)}><span className={eco ? '' : 'status-dot'}/>{eco ? 'MODE ÉCO' : 'EXPÉRIENCE 3D'}</button>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      <div ref={progress} className="scroll-progress"/>
    </header>
  </>
}

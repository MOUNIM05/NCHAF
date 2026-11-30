import {useEffect, useRef} from 'react'
import {ArrowDown, ArrowUpRight} from 'lucide-react'
import {useExperience} from '../hooks/useExperience'
import ProductStage from './ProductStage'
import {gsap, ScrollTrigger} from './MotionSystem'

export default function Hero() {
  const section = useRef()
  const progress = useRef(0)
  const {reduced, eco} = useExperience()
  useEffect(() => {
    if (reduced || eco) { progress.current = 0; return }
    const context = gsap.context(() => {
      gsap.from('.hero-enter', {y: 45, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'power3.out', delay: 0.15})
      gsap.to('.hero-copy-block', {y: -65, opacity: 0.12, ease: 'none', scrollTrigger: {
        trigger: section.current, start: 'top top', end: 'bottom 70%', scrub: 0.7,
      }})
      ScrollTrigger.create({trigger: section.current, start: 'top top', end: 'bottom top', onUpdate: self => { progress.current = self.progress }})
    }, section)
    return () => context.revert()
  }, [reduced, eco])
  return <section id="top" className="hero" ref={section}>
    <div className="hero-sticky">
      <div className="hero-stage-wrap"><ProductStage mode="hero" progress={progress}/></div>
      <div className="hero-overline hero-enter">UNE AUTRE IDÉE DU QUOTIDIEN.<span>MAROC — 2026</span></div>
      <div className="hero-copy-block">
        <h1><span className="hero-brand hero-enter">NCHAF<span className="lime">.</span></span><span className="hero-statement hero-enter">SMART DRYING.<br/><span className="text-outline">REIMAGINED.</span></span></h1>
        <p className="hero-enter hero-subtitle">Trois façons de sécher.<br/>Une nouvelle expérience du quotidien.</p>
        <a className="hero-cta hero-enter" href="#produits"><span>DÉCOUVRIR LA COLLECTION</span><span className="arrow-disc"><ArrowUpRight size={23}/></span></a>
      </div>
      <div className="hero-product-label"><div><small>01 / LA COLLECTION</small><strong>NCHAF HOME</strong><span>Armoire de séchage intelligente</span></div></div>
      <div className="hero-bottom"><a href="#probleme"><span className="scroll-disc"><ArrowDown size={16}/></span> DÉFILER POUR DÉCOUVRIR</a><span>TROIS FORMATS. UN MÊME ÉLAN.</span><span>MODÈLES 3D CONCEPTUELS</span></div>
    </div>
  </section>
}

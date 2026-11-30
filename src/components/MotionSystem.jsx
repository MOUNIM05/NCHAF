import {useEffect, useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {useExperience} from '../hooks/useExperience'

gsap.registerPlugin(ScrollTrigger)
export {gsap, ScrollTrigger}

export default function MotionSystem() {
  const {reduced, eco} = useExperience()
  const cursor = useRef(null)

  useEffect(() => {
    let frame
    const refresh = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => ScrollTrigger.refresh()) }
    const observer = new ResizeObserver(refresh)
    const main = document.querySelector('main')
    if (main) observer.observe(main)
    refresh()
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [reduced, eco])

  useEffect(() => {
    if (reduced || eco) return
    const lenis = new Lenis({duration: 1.05, smoothWheel: true, syncTouch: false, anchors: {offset: -90}})
    lenis.on('scroll', ScrollTrigger.update)
    const tick = time => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reduced, eco])

  useEffect(() => {
    const context = gsap.context(() => {
      if (reduced) return
      gsap.utils.toArray('[data-reveal]').forEach(element => {
        gsap.fromTo(element, {y: 32, opacity: 0}, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: {trigger: element, start: 'top 93%', once: true},
        })
      })
    })
    return () => context.revert()
  }, [reduced])

  useEffect(() => {
    if (reduced || eco || !matchMedia('(pointer:fine)').matches) return
    const move = event => {
      if (!cursor.current) return
      cursor.current.style.opacity = '1'
      cursor.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      cursor.current.classList.toggle('is-link', !!event.target.closest('a, button, input, select, textarea, canvas'))
    }
    const hide = () => { if (cursor.current) cursor.current.style.opacity = '0' }
    window.addEventListener('pointermove', move, {passive: true})
    document.addEventListener('pointerleave', hide)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', hide) }
  }, [reduced, eco])

  return !reduced && !eco ? <div ref={cursor} className="cursor-ring" aria-hidden="true"/> : null
}

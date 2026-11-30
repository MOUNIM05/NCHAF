import {createContext, useContext, useEffect, useState} from 'react'

export const ExperienceContext = createContext(null)
export const useExperience = () => useContext(ExperienceContext)

export function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

export function useVisibility(ref, margin = '0px') {
  const [visible, setVisible] = useState(false)
  const [visited, setVisited] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setVisited(true)
    }, {rootMargin: margin})
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, margin])
  return {visible, visited}
}

export function usePageVisible() {
  const [visible, setVisible] = useState(document.visibilityState !== 'hidden')
  useEffect(() => {
    const update = () => setVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return visible
}

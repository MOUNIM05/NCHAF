import {Component, Suspense, lazy, useCallback, useEffect, useRef, useState} from 'react'
import {Crosshair, LoaderCircle, Rotate3D, ZoomIn, ZoomOut} from 'lucide-react'
import {useExperience, usePageVisible, useVisibility} from '../hooks/useExperience'

const ProductCanvas = lazy(() => import('../scene/ProductCanvas'))

class SceneBoundary extends Component {
  state = {failed: false}
  static getDerivedStateFromError() { return {failed: true} }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : this.props.children }
}

let webglSupport
function supportsWebGL() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    webglSupport = !!context
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch { webglSupport = false }
  return webglSupport
}

export default function ProductStage({variant = 'home', mode = 'viewer', progress, running = true, deployed = true, details = false, airflow = false}) {
  const host = useRef()
  const {visible, visited} = useVisibility(host, '100px')
  const pageVisible = usePageVisible()
  const {eco, reduced, low} = useExperience()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [command, setCommand] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [support, setSupport] = useState(null)
  const markReady = useCallback(() => setReady(true), [])
  const markFailed = useCallback(() => setFailed(true), [])
  useEffect(() => { if (visited && !eco) setSupport(supportsWebGL()) }, [visited, eco, attempt])
  useEffect(() => { setReady(false); setFailed(false) }, [variant, eco])
  useEffect(() => { if (!visible) setReady(false) }, [visible])
  const fallback = eco || failed || support === false
  const send = type => setCommand(previous => ({type, id: (previous?.id || 0) + 1}))

  return <div ref={host} className={`product-stage ${mode}-stage ${ready && !fallback ? 'scene-ready' : ''} ${fallback ? 'is-fallback' : ''}`}
    data-model={variant} data-scene-ready={ready && !fallback}>
    <img className="stage-poster" src={`${import.meta.env.BASE_URL}images/nchaf-${variant}.webp`}
      alt={`Vue conceptuelle NCHAF ${variant === 'classic' ? 'CLASSIC+' : variant.toUpperCase()}`}
      loading={mode === 'hero' ? 'eager' : 'lazy'} fetchpriority={mode === 'hero' ? 'high' : 'auto'} width="1672" height="941"/>
    {visible && !fallback && support && <SceneBoundary key={`${variant}-${attempt}`} onFail={markFailed}>
      <Suspense fallback={null}>
        <div className="stage-canvas" role="img" aria-label={`Modèle 3D interactif NCHAF ${variant}`}>
          <ProductCanvas variant={variant} mode={mode} progress={progress} low={low} reduced={reduced}
            running={running} active={visible && pageVisible} deployed={deployed} details={details} airflow={airflow}
            command={command} onReady={markReady} onLost={markFailed}/>
        </div>
      </Suspense>
    </SceneBoundary>}
    {!ready && !fallback && <div className="stage-loading" role="status"><LoaderCircle size={14}/> PRÉPARATION DE LA SCÈNE 3D</div>}
    {fallback && <div className="fallback-label" role="status">{eco ? 'VUE ÉCO · VISUEL CONCEPTUEL' : 'VUE ALTERNATIVE · 3D INDISPONIBLE'}
      {!eco && <button type="button" onClick={() => { setFailed(false); setReady(false); setAttempt(a => a + 1) }}>Réessayer la 3D</button>}
    </div>}
    {mode === 'viewer' && <div className="stage-tools" role="group" aria-label="Commandes du modèle 3D">
      {[['left', 'Tourner à gauche', Rotate3D], ['in', 'Zoomer', ZoomIn], ['out', 'Dézoomer', ZoomOut], ['reset', 'Recentrer', Crosshair]].map(([type, label, Icon]) =>
        <button type="button" key={type} title={label} aria-label={label} disabled={!ready || fallback} onClick={() => send(type)}><Icon size={17}/></button>)}
    </div>}
    {mode === 'viewer' && !fallback && <div className="stage-keyboard" tabIndex={0} aria-label="Commandes clavier : flèches pour tourner, plus et moins pour zoomer, Début pour recentrer"
      onKeyDown={event => {
        const keys = {ArrowLeft: 'left', ArrowRight: 'right', '+': 'in', '=': 'in', '-': 'out', Home: 'reset'}
        if (keys[event.key] && ready) { event.preventDefault(); send(keys[event.key]) }
      }}>CLAVIER <span>← → / + −</span></div>}
  </div>
}

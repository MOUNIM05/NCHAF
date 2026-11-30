import {useRef, useState} from 'react'
import {ArrowUpRight, Check, Download, LoaderCircle} from 'lucide-react'

export default function Contact() {
  const form = useRef()
  const idempotency = useRef(null)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [draft, setDraft] = useState(null)
  const submit = async event => {
    event.preventDefault()
    if (status === 'sending') return
    const values = Object.fromEntries(new FormData(form.current))
    const payload = {...values, consent: values.consent === 'on'}
    setDraft(payload)
    setStatus('sending'); setMessage('')
    idempotency.current ||= crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
    try {
      const response = await fetch('/api/contact', {method: 'POST', headers: {'Content-Type': 'application/json', 'Idempotency-Key': idempotency.current}, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000)})
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.message || 'L’envoi est momentanément indisponible. Votre message n’a pas été envoyé.')
      setStatus('success'); setMessage('Votre message a été transmis. Merci de votre intérêt pour NCHAF.')
      form.current.reset(); setDraft(null); idempotency.current = null
    } catch (error) {
      setStatus('error'); setMessage(error.name === 'TimeoutError' ? 'Le délai de réponse est dépassé. La livraison n’a pas pu être confirmée. Réessayez avec le même message.' : error instanceof TypeError || error.message.includes('JSON') ? 'L’envoi est momentanément indisponible. Votre message n’a pas été envoyé.' : error.message)
    }
  }
  const download = () => {
    if (!draft) return
    const blob = new Blob([`MESSAGE POUR NCHAF\n\nNom : ${draft.name}\nE-mail : ${draft.email}\nObjet : ${draft.subject}\n\n${draft.message}\n\nBrouillon téléchargé — aucun envoi confirmé.`], {type: 'text/plain;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a'); link.href = url; link.download = 'message-nchaf.txt'; link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <section id="contact" className="section contact-section"><div className="container">
    <div className="contact-heading" data-reveal><span className="eyebrow"><span className="index">08</span> LET’S SHAPE WHAT’S NEXT</span><h2>La suite commence<br/><span className="serif">par une conversation.</span><ArrowUpRight aria-hidden="true"/></h2></div>
    <div className="contact-layout"><div className="contact-copy"><p>Une question sur le concept ? Une envie de contribuer aux essais, de participer à l’étude ou d’explorer un partenariat ? Parlons de ce que nous pouvons construire.</p><span className="contact-location"><span className="status-dot"/> MAROC · OUVERT AUX COLLABORATIONS</span><div className="contact-mark" aria-hidden="true">N<span>↗</span></div></div>
      <form ref={form} onSubmit={submit} className="contact-form" onChange={() => { if (status !== 'sending') idempotency.current = null }}>
        <div className="contact-fields"><label>Votre nom<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Nom et prénom"/></label><label>Votre e-mail<input name="email" autoComplete="email" type="email" required maxLength={254} placeholder="vous@exemple.com"/></label></div>
        <label>Votre sujet<select name="subject" defaultValue="Découvrir le projet"><option>Découvrir le projet</option><option>Participer à l’étude</option><option>Proposer un partenariat</option><option>Échanger sur le développement</option></select></label>
        <label>Votre message<textarea name="message" rows={3} required minLength={10} maxLength={4000} placeholder="Les bonnes idées commencent par quelques mots…"/></label>
        <label className="honeypot" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off"/></label>
        <label className="consent-field"><input name="consent" type="checkbox" required/><span>J’accepte que mes coordonnées soient utilisées pour répondre à mon message.</span></label>
        <div className="contact-submit-row"><span>Vos données servent uniquement à cet échange.</span><button className="submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'ENVOI…' : 'ENVOYER LE MESSAGE'}{status === 'sending' ? <LoaderCircle className="spinner" size={19}/> : <ArrowUpRight size={19}/>}</button></div>
        {message && <div className={`contact-status ${status}`} role={status === 'error' ? 'alert' : 'status'}>{status === 'success' && <Check size={17}/>}<p>{message}</p>{status === 'error' && <button className="text-link" type="button" onClick={download}><Download size={15}/> Télécharger mon message</button>}</div>}
      </form>
    </div>
  </div></section>
}

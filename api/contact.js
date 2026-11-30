const SUBJECTS = new Set(['Découvrir le projet', 'Participer à l’étude', 'Proposer un partenariat', 'Échanger sur le développement'])
const emailPattern = /^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/

export function validateContact(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const {name, email, subject, message, consent, website} = value
  if ([name, email, subject, message].some(item => typeof item !== 'string')) return null
  if (name.trim().length < 2 || name.length > 100 || /[\r\n]/.test(name)) return null
  if (email.length > 254 || !emailPattern.test(email.trim())) return null
  if (!SUBJECTS.has(subject) || message.trim().length < 10 || message.length > 4000 || consent !== true) return null
  if (website !== undefined && typeof website !== 'string') return null
  return {name: name.trim(), email: email.trim(), subject, message: message.trim(), spam: !!website}
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ok: false, message: 'Méthode non autorisée.'})
  }
  const origin = req.headers.origin
  const host = req.headers.host
  if (origin) {
    try { if (new URL(origin).host !== host) return res.status(403).json({ok: false, message: 'Origine non autorisée.'}) }
    catch { return res.status(403).json({ok: false, message: 'Origine non autorisée.'}) }
  }
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).json({ok: false, message: 'Format de message non pris en charge.'})
  let body = req.body
  try { if (typeof body === 'string') { if (Buffer.byteLength(body, 'utf8') > 12000) throw new Error(); body = JSON.parse(body) } }
  catch { return res.status(400).json({ok: false, message: 'Le message est invalide ou trop long.'}) }
  const contact = validateContact(body)
  if (!contact) return res.status(400).json({ok: false, message: 'Vérifiez le nom, l’e-mail, le message et votre consentement.'})
  if (contact.spam) return res.status(400).json({ok: false, message: 'Le formulaire n’a pas pu être transmis.'})
  const {RESEND_API_KEY, CONTACT_TO, CONTACT_FROM} = process.env
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return res.status(503).json({ok: false, message: 'La messagerie NCHAF n’est pas encore disponible. Votre message n’a pas été envoyé ; vous pouvez le télécharger et réessayer plus tard.'})
  const requestKey = req.headers['idempotency-key']
  const headers = {'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json'}
  if (typeof requestKey === 'string' && /^[\w-]{16,100}$/.test(requestKey)) headers['Idempotency-Key'] = requestKey
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers, signal: AbortSignal.timeout(10000),
      body: JSON.stringify({from: CONTACT_FROM, to: [CONTACT_TO], reply_to: contact.email,
        subject: `[NCHAF] ${contact.subject}`, text: `Nom : ${contact.name}\nE-mail : ${contact.email}\n\n${contact.message}`}),
    })
    if (!response.ok) throw new Error('Provider rejected request')
    const result = await response.json()
    if (!result.id) throw new Error('Missing delivery identifier')
    return res.status(200).json({ok: true})
  } catch {
    return res.status(502).json({ok: false, message: 'La transmission n’a pas pu être confirmée. Réessayez plus tard ; vous pouvez télécharger votre message.'})
  }
}

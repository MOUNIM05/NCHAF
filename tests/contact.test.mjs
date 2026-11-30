import assert from 'node:assert/strict'
import test from 'node:test'
import handler, {validateContact} from '../api/contact.js'

const valid = {name: 'Test NCHAF', email: 'test@example.com', subject: 'Découvrir le projet', message: 'Message de test automatisé, aucune livraison réelle.', consent: true, website: ''}
function response() {
  return {headers: {}, setHeader(k, v) { this.headers[k] = v }, status(code) { this.code = code; return this }, json(value) { this.body = value; return this }}
}
const request = (body = valid) => ({method: 'POST', headers: {'content-type': 'application/json', host: 'localhost:5173', origin: 'http://localhost:5173'}, body})

test('Contact validates consent, field types, limits and header injection', () => {
  assert.equal(validateContact(valid).email, valid.email)
  for (const invalid of [null, [], {...valid, consent: false}, {...valid, email: 'not-an-email'}, {...valid, name: 'A\nB'}, {...valid, message: 'court'}, {...valid, message: 'a'.repeat(4001)}, {...valid, name: 42}, {...valid, subject: 'unknown'}]) assert.equal(validateContact(invalid), null)
})

test('Contact rejects foreign origins, malformed JSON, methods and honeypot', async () => {
  for (const [req, code] of [[{...request(), method: 'GET'}, 405], [{...request(), headers: {...request().headers, origin: 'https://other.example'}}, 403], [request('{bad'), 400], [request({...valid, website: 'bot.example'}), 400]]) {
    const res = response(); await handler(req, res); assert.equal(res.code, code); assert.equal(res.body.ok, false)
  }
})

test('Missing email configuration never returns a false success', async () => {
  const key = process.env.RESEND_API_KEY
  delete process.env.RESEND_API_KEY
  try { const res = response(); await handler(request(), res); assert.equal(res.code, 503); assert.equal(res.body.ok, false) }
  finally { if (key) process.env.RESEND_API_KEY = key }
})

test('Email delivery is confirmed only after provider acceptance; no actual messages are sent by tests', async () => {
  const previous = {fetch: global.fetch, key: process.env.RESEND_API_KEY, to: process.env.CONTACT_TO, from: process.env.CONTACT_FROM}
  process.env.RESEND_API_KEY = 'test-only'; process.env.CONTACT_TO = 'receiver@example.com'; process.env.CONTACT_FROM = 'sender@example.com'
  try {
    let payload
    global.fetch = async (_, options) => { payload = JSON.parse(options.body); return {ok: true, json: async () => ({id: 'mocked-id'})} }
    const res = response(); await handler(request(), res)
    assert.equal(res.code, 200); assert.equal(res.body.ok, true)
    assert.equal(payload.reply_to, valid.email); assert.deepEqual(payload.to, ['receiver@example.com'])
    global.fetch = async () => ({ok: false})
    const rejected = response(); await handler(request(), rejected); assert.equal(rejected.code, 502)
  } finally {
    global.fetch = previous.fetch
    for (const [key, value] of [['RESEND_API_KEY', previous.key], ['CONTACT_TO', previous.to], ['CONTACT_FROM', previous.from]]) { if (value === undefined) delete process.env[key]; else process.env[key] = value }
  }
})

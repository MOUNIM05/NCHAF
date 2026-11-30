import base from './playwright.config.js'

export default {...base, use: {...base.use, baseURL: 'http://localhost:4173'}, webServer: undefined}

import {test, expect} from '@playwright/test'

async function eco(page) {
  await page.addInitScript(() => localStorage.setItem('nchaf-eco', 'true'))
}
async function jump(page, selector) {
  await page.locator(selector).scrollIntoViewIfNeeded()
  await page.waitForTimeout(250)
}

test('Desktop: real GLB, model switching, orbit, zoom, deploy and airflow', async ({page}) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('/')
  await expect(page.locator('.hero-stage')).toHaveAttribute('data-scene-ready', 'true', {timeout: 60000})
  await page.waitForTimeout(1400)
  await page.screenshot({path: 'docs/desktop-hero.png'})
  await page.emulateMedia({reducedMotion: 'reduce'})
  await jump(page, '.collection-viewer')
  const stage = page.locator('.viewer-stage')
  await expect(stage).toHaveAttribute('data-scene-ready', 'true', {timeout: 45000})
  await page.waitForTimeout(400)
  const beforeZoom = await stage.locator('canvas').screenshot()
  await page.getByRole('button', {name: 'Zoomer', exact: true}).click()
  await page.waitForTimeout(300)
  const afterZoom = await stage.locator('canvas').screenshot()
  expect(beforeZoom.equals(afterZoom), 'Zoom changes the actual rendered 3D camera').toBe(false)
  await page.getByRole('button', {name: 'Tourner à gauche'}).click()
  await page.getByRole('button', {name: 'Recentrer', exact: true}).click()
  await page.getByRole('button', {name: 'Détails des composants'}).click()
  await expect(page.locator('.component-details')).toContainText('Portes transparentes')
  await page.getByRole('button', {name: 'Visualiser le flux d’air'}).click()
  await expect(page.getByRole('button', {name: 'Masquer le flux d’air'})).toHaveAttribute('aria-pressed', 'true')
  const canvas = stage.locator('canvas')
  const rect = await canvas.boundingBox()
  await page.mouse.move(rect.x + rect.width * 0.5, rect.y + rect.height * 0.5)
  await page.mouse.down(); await page.mouse.move(rect.x + rect.width * 0.7, rect.y + rect.height * 0.5, {steps: 8}); await page.mouse.up()
  for (const [label, id] of [['GO', 'go'], ['CLASSIC+', 'classic'], ['HOME', 'home']]) {
    await page.getByRole('tab', {name: new RegExp(`^0[123] ${label.replace('+', '\\+')} `)}).click()
    await expect(stage).toHaveAttribute('data-model', id)
    await expect(stage).toHaveAttribute('data-scene-ready', 'true', {timeout: 45000})
    await page.getByRole('button', {name: id === 'home' ? 'Fermer les portes' : 'Replier le modèle'}).click()
    await expect(page.getByRole('button', {name: id === 'home' ? 'Ouvrir les portes' : 'Déployer le modèle'})).toHaveAttribute('aria-pressed', 'false')
  }
  await jump(page, '.collection-viewer')
  await page.screenshot({path: 'docs/desktop-collection.png'})
  expect(errors).toEqual([])
})

test('Scroll controls the four technology phases and keeps navigation targets valid', async ({page}) => {
  await page.goto('/')
  const positions = await page.locator('#technologie').evaluate(element => {
    const top = element.getBoundingClientRect().top + scrollY
    return {start: top - innerHeight * 0.15, travel: element.offsetHeight - innerHeight * 0.75}
  })
  for (const step of [0, 1, 2, 3]) {
    await page.evaluate(({start, travel, step}) => window.scrollTo(0, start + travel * (step + 0.5) / 4), {...positions, step})
    await expect(page.locator('.tech-step.active button>span')).toHaveText(`0${step + 1}`)
  }
  await expect(page.locator('.technology-stage')).toHaveAttribute('data-scene-ready', 'true', {timeout: 45000})
  await page.screenshot({path: 'docs/desktop-technology.png'})
  const missing = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.hash).filter(hash => hash.length > 1 && !document.getElementById(decodeURIComponent(hash.slice(1)))))
  expect(missing).toEqual([])
})

test('Study, charts, economic loss scenario, questionnaire and honest contact failure', async ({page}) => {
  await eco(page); await page.goto('/')
  await jump(page, '.research-chart-wrap')
  await page.getByRole('button', {name: 'Répartition', exact: true}).click()
  await expect(page.getByRole('button', {name: 'Répartition', exact: true})).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', {name: /Agadir\s*35/}).click()
  await expect(page.locator('.city-detail h3')).toHaveText('Agadir.')
  for (const label of ['Segmentation', 'Concurrence', 'PESTEL', 'SWOT', 'Porter', 'Faisabilité', 'La demande']) {
    await page.getByRole('tab', {name: label, exact: true}).click()
    await expect(page.locator('#research-content')).not.toBeEmpty()
  }
  await jump(page, '#business')
  const initial = await page.locator('.simulation-results').innerText()
  expect(initial.replace(/\s/g, '')).toContain('34900DH')
  await page.getByRole('slider', {name: 'Coût unitaire supposé'}).fill('1000')
  await expect(page.locator('.simulation-results .negative').first()).toBeVisible()
  await page.getByRole('slider', {name: 'Prix de vente supposé'}).fill('1200')
  await expect(page.locator('.simulation-results .negative')).toHaveCount(0)
  for (let i = 0; i < 5; i++) await page.locator('.survey-answers button').first().click()
  await expect(page.getByText('Démo terminée.', {exact: true})).toBeVisible()
  await page.getByRole('button', {name: 'Recommencer', exact: true}).click()
  await expect(page.locator('.survey-answers')).toBeVisible()
  // Even when real mail credentials are configured, browser tests must never send an email.
  await page.route('**/api/contact', route => route.fulfill({status: 503, contentType: 'application/json', body: JSON.stringify({ok: false, message: 'La messagerie NCHAF n’est pas encore disponible. Votre message n’a pas été envoyé.'})}))
  await page.getByLabel('Votre nom', {exact: true}).fill('Test NCHAF')
  await page.getByLabel('Votre e-mail', {exact: true}).fill('test@example.com')
  await page.getByLabel('Votre message', {exact: true}).fill('Ceci est un test local du formulaire, sans envoi réel.')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', {name: 'ENVOYER LE MESSAGE'}).click()
  await expect(page.getByRole('alert')).toContainText('Votre message n’a pas été envoyé')
  const download = page.waitForEvent('download')
  await page.getByRole('button', {name: 'Télécharger mon message'}).click()
  expect((await download).suggestedFilename()).toBe('message-nchaf.txt')
  await page.screenshot({path: 'docs/desktop-contact.png'})
  await page.route('**/api/contact', route => route.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({ok: true})}))
  await page.getByRole('button', {name: 'ENVOYER LE MESSAGE'}).click()
  await expect(page.locator('.contact-status.success')).toContainText('Votre message a été transmis')
  await expect(page.getByLabel('Votre nom', {exact: true})).toHaveValue('')
})

test('Responsive layouts have no horizontal page overflow at phone, tablet and laptop sizes', async ({page}) => {
  await eco(page)
  for (const [width, height] of [[360, 800], [390, 844], [768, 1024], [1024, 768], [1440, 900]]) {
    await page.setViewportSize({width, height}); await page.goto('/')
    for (const selector of ['#top', '#probleme', '#solution', '#produits', '#technologie', '#comparaison', '#marche', '#business', '#enquete', '#roadmap', '#contact']) {
      await jump(page, selector)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px: ${selector}`).toBe(true)
    }
    if (width === 390) { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({path: 'docs/mobile-hero.png'}); await page.getByRole('button', {name: 'Ouvrir le menu'}).click(); await page.getByRole('navigation').getByRole('link', {name: 'Contact', exact: true}).click(); await expect(page.getByRole('button', {name: 'Ouvrir le menu'})).toHaveAttribute('aria-expanded', 'false') }
  }
})

test('Mobile loads real 3D and reduced-motion leaves every phase accessible', async ({page}) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.setViewportSize({width: 390, height: 844})
  await page.emulateMedia({reducedMotion: 'reduce'})
  await page.goto('/')
  await expect(page.locator('.hero-stage')).toHaveAttribute('data-scene-ready', 'true', {timeout: 45000})
  await page.screenshot({path: 'docs/mobile-3d.png'})
  await jump(page, '#technologie')
  await page.getByRole('button', {name: /04 Une commande/}).click()
  await expect(page.locator('.tech-step.active button>span')).toHaveText('04')
  await expect(page.getByText('Le capteur d’humidité et la commande pourraient adapter la ventilation.', {exact: false})).toBeVisible()
  expect(errors).toEqual([])
})

test('No WebGL uses existing product visuals and eco mode persists', async ({page}) => {
  const threeRequests = []
  page.on('request', request => { if (/\/(three-core|three-vendor|ProductCanvas)[^/]*\.js/.test(request.url())) threeRequests.push(request.url()) })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, ...args) { return /webgl/.test(type) ? null : original.call(this, type, ...args) }
  })
  await page.goto('/')
  await expect(page.locator('.hero-stage .fallback-label')).toContainText('3D INDISPONIBLE')
  await expect(page.locator('.hero-stage .stage-poster')).toBeVisible()
  await page.getByRole('button', {name: 'EXPÉRIENCE 3D', exact: true}).click()
  await expect(page.getByRole('button', {name: 'MODE ÉCO', exact: true})).toHaveAttribute('aria-pressed', 'true')
  await page.reload()
  await expect(page.getByRole('button', {name: 'MODE ÉCO', exact: true})).toHaveAttribute('aria-pressed', 'true')
  expect(await page.locator('canvas').count()).toBe(0)
  expect(threeRequests, 'Fallback must not download the Three.js runtime').toEqual([])
})

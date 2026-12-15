import { expect, test, type Page } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const viewports = [
  { name: '320x568', width: 320, height: 568 },
  { name: '360x640', width: 360, height: 640 },
  { name: '375x667', width: 375, height: 667 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '568x320-landscape', width: 568, height: 320 },
  { name: '844x390-landscape', width: 844, height: 390 },
]

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }))
  expect(dimensions.document, `document overflow: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport)
  expect(dimensions.body, `body overflow: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport)

  const section = page.locator('section.screen')
  await expect.poll(async () => {
    const bounds = await section.boundingBox()
    return bounds ? Math.abs(bounds.x + bounds.width / 2 - dimensions.viewport / 2) : 0
  }, { message: 'screen should be horizontally centered after its entrance animation' }).toBeLessThanOrEqual(2)
}

for (const viewport of viewports) {
  test(`journey and layout at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    const reducedMotion = viewport.name !== '1920x1080'
    await page.emulateMedia({ reducedMotion: reducedMotion ? 'reduce' : 'no-preference' })
    await page.goto('/')
    if (!reducedMotion) {
      await expect(page.locator('.welcome-copy')).toHaveCSS('opacity', '1', { timeout: 6000 })
    }

    const screenshotDir = `test-results/audit/${viewport.name}`
    await mkdir(screenshotDir, { recursive: true })
    await page.screenshot({ path: `${screenshotDir}/01-welcome.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')

    await page.getByRole('button', { name: /Descubrir mi sorpresa/ }).click()
    await expect(page.getByRole('heading', { name: /pastel/i })).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/02-cake.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')

    await page.getByRole('button', { name: /Apagar las velitas/ }).click()
    await expect(page.getByText(/Que todos tus deseos se hagan realidad/)).toBeVisible()
    await page.getByRole('button', { name: /Seguir con mi sorpresa/ }).click()
    await expect(page.getByRole('heading', { name: /El jardín mágico/ })).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/03-garden.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3')

    const flowerNames = ['Felicidad', 'Salud', 'Sueños', 'Amor', 'Sonrisas']
    const firstFlower = page.getByRole('button', { name: /Felicidad/ })
    await firstFlower.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText(/nunca te falten motivos para ser feliz/)).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/03-garden-wish.png`, fullPage: true })
    await expect(page.getByText(/Has descubierto 1 de 5 deseos/)).toBeVisible()
    await page.getByRole('button', { name: 'Volver al jardín' }).click()
    await page.getByRole('button', { name: /Felicidad/ }).click()
    await expect(page.getByText(/Has descubierto 1 de 5 deseos/)).toBeVisible()
    await page.getByRole('button', { name: 'Volver al jardín' }).click()

    const wishMessages = [
      /mucha salud, tranquilidad y energía/,
      /cada sueño que guardas en tu corazón/,
      /rodeada de muchísimo amor/,
      /tus 28 años estén llenos de risas/,
    ]
    for (const [index, flower] of flowerNames.slice(1).entries()) {
      await page.getByRole('button', { name: new RegExp(flower) }).click()
      await expect(page.locator('#garden-wish-message')).toBeVisible()
      await expect(page.locator('#garden-wish-message')).toContainText(wishMessages[index])
      await page.getByRole('button', { name: 'Volver al jardín' }).click()
    }
    await expect(page.getByText(/Has descubierto 5 de 5 deseos/)).toBeVisible()
    await expect(page.getByRole('heading', { name: /Feliz cumpleaños, mi niña hermosa/ })).toBeVisible()
    await expect(page.locator('.confetti-layer')).toHaveCount(reducedMotion ? 0 : 1)
    await page.screenshot({ path: `${screenshotDir}/03-garden-complete.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    await page.getByRole('button', { name: /Felicidad/ }).click()
    await expect(page.getByText(/Has descubierto 5 de 5 deseos/)).toBeVisible()
    await page.getByRole('button', { name: 'Volver al jardín' }).click()

    await page.getByRole('button', { name: /Continuar con mi sorpresa/ }).click()
    await expect(page.getByRole('heading', { name: /carta para mi niña/i })).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/04-letter.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '4')
    await page.getByRole('button', { name: /Toca para que el panda te entregue la carta/ }).click()
    await expect(page.getByText(/Hoy es un día muy especial porque estás cumpliendo 28/)).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/04-letter-open.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    if (viewport.height <= 667) {
      const pageDimensions = await page.evaluate(() => ({
        scrollHeight: document.documentElement.scrollHeight,
        clientHeight: document.documentElement.clientHeight,
      }))
      expect(pageDimensions.scrollHeight).toBeGreaterThan(pageDimensions.clientHeight)
    }

    await page.getByRole('button', { name: /Hay algo más para ti/ }).click()
    await expect(page.getByRole('heading', { name: /todavía falta algo/i })).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/05-gift.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '5')
    await page.getByRole('button', { name: /Abrir mi regalito/ }).click()
    await expect(page.getByText(/tu cumpleaños todavía tiene más momentos bonitos/)).toBeVisible()
    await page.screenshot({ path: `${screenshotDir}/05-gift-open.png`, fullPage: true })
    await expectNoHorizontalOverflow(page)
  })
}

test('garden can continue without discovering every flower', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('button', { name: /Descubrir mi sorpresa/ }).click()
  await page.getByRole('button', { name: /Apagar las velitas/ }).click()
  await page.getByRole('button', { name: /Seguir con mi sorpresa/ }).click()
  await page.getByRole('button', { name: /Continuar con mi sorpresa/ }).click()
  await expect(page.getByRole('heading', { name: /carta para mi niña/i })).toBeVisible()
})

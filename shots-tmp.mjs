process.chdir('/Users/musichen/_projects/_projects_experiments_incubatephase_or_owntooling_miniprjs/music_software_experiments/13-acryl-composer')

import { createRequire } from 'node:module'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { pinnedInstance, withPort } from '@acryldev/instance'
import { createApp } from './src/app.ts'

const require = createRequire(import.meta.url)
const { chromium } = require('/opt/homebrew/lib/node_modules/playwright')

const scratch = join(process.cwd(), '.acrylblends', 'test')
mkdirSync(scratch, { recursive: true })
const home = mkdtempSync(join(scratch, 'shots-'))
const app = await createApp(withPort(pinnedInstance(home, { root: process.cwd() }), 0))

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'dark' })
const page = await context.newPage()

await page.goto(`${app.url}/docs`, { waitUntil: 'networkidle' })
await page.waitForSelector('#toc a')
await page.fill('#q', 'borrow')
await page.waitForTimeout(400)
await page.screenshot({ path: '/tmp/shots/13-docs.png' })
console.log('docs sections:', await page.locator('#toc a').count(), '| hits:', await page.locator('#hits button').count())

await page.goto(`${app.url}/`, { waitUntil: 'networkidle' })
await page.waitForSelector('#chords tbody tr')
const result = await app.root.tools.call('composer_sketch', { brief: 'dark 8-bar verse', root: 4, play: false })
console.log('sketch:', JSON.stringify(result).slice(0, 120))
await page.waitForFunction(() => document.querySelectorAll('#progression .chip').length > 0, null, { timeout: 15000 })
await page.waitForTimeout(900)
await page.screenshot({ path: '/tmp/shots/14-sketch.png' })
console.log('page shows:', (await page.locator('#progression .chip strong').allTextContents()).join(' | '))

await browser.close()
await app.stop()
rmSync(home, { recursive: true, force: true })

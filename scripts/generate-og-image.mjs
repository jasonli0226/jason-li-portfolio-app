/**
 * Renders public/og-image.png (1200×630) from HTML/CSS so typography
 * matches the site (Inter, dark navy, cyan accent).
 *
 * Usage: node scripts/generate-og-image.mjs
 *
 * Looks for Playwright in this repo, then in a local slides template
 * path used on the preview box. Chrome is launched via
 * PLAYWRIGHT_CHROME or /usr/bin/google-chrome.
 */
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const outPath = path.join(root, 'public', 'og-image.png')
const catPath = path.join(root, 'src', 'assets', 'about-cat.webp')
const WIDTH = 1200
const HEIGHT = 630

function loadPlaywright() {
  const require = createRequire(import.meta.url)
  const candidates = [
    path.join(root, 'node_modules', 'playwright'),
    '/workspace/pi-slides-skill/skills/web-slides/template/node_modules/playwright',
  ]
  for (const dir of candidates) {
    try {
      return require(dir)
    } catch {
      // keep looking
    }
  }
  throw new Error(
    'Playwright not found. Install it, or set a path this script can require.',
  )
}

const { chromium } = loadPlaywright()
const executablePath =
  process.env.PLAYWRIGHT_CHROME ||
  (fs.existsSync('/usr/bin/google-chrome')
    ? '/usr/bin/google-chrome'
    : undefined)

const catBuf = fs.readFileSync(catPath)
const catUrl = `data:image/webp;base64,${catBuf.toString('base64')}`

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      overflow: hidden;
      background: #05080f;
      font-family: Inter, ui-sans-serif, system-ui, sans-serif;
      color: #e2e8f0;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      position: relative;
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      padding: 72px 72px 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 56px;
      overflow: hidden;
    }
    .glow-a, .glow-b, .glow-c {
      position: absolute;
      border-radius: 50%;
      filter: blur(60px);
      pointer-events: none;
    }
    .glow-a {
      width: 520px; height: 520px;
      left: -120px; top: -180px;
      background: rgba(34, 211, 238, 0.22);
    }
    .glow-b {
      width: 420px; height: 420px;
      right: 180px; bottom: -200px;
      background: rgba(59, 130, 246, 0.18);
    }
    .glow-c {
      width: 280px; height: 280px;
      right: -40px; top: -80px;
      background: rgba(129, 140, 248, 0.16);
    }
    .copy { position: relative; z-index: 1; flex: 1; min-width: 0; }
    .kicker {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 18px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #22d3ee;
      margin-bottom: 28px;
    }
    h1 {
      font-size: 72px;
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 0.95;
      color: #e2e8f0;
    }
    .title {
      margin-top: 28px;
      font-size: 28px;
      font-weight: 600;
      line-height: 1.25;
      background: linear-gradient(90deg, #22d3ee, #60a5fa);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .rule {
      margin-top: 32px;
      width: 64px;
      height: 3px;
      border-radius: 999px;
      background: #22d3ee;
    }
    .url {
      margin-top: 28px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 16px;
      color: #94a3b8;
    }
    .portrait {
      position: relative;
      z-index: 1;
      flex: 0 0 auto;
      width: 324px;
      height: 486px;
      border-radius: 24px;
      object-fit: cover;
      object-position: 50% 28%;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      outline: 1px solid rgba(34, 211, 238, 0.3);
      outline-offset: -1px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="glow-a"></div>
    <div class="glow-b"></div>
    <div class="glow-c"></div>
    <div class="copy">
      <p class="kicker">Portfolio</p>
      <h1>LI KWAN HO<br>JASON</h1>
      <p class="title">AI &amp; Data Architect | Senior Data Scientist</p>
      <div class="rule"></div>
      <p class="url">jasonli0226.github.io/jason-li-portfolio-app</p>
    </div>
    <img
      class="portrait"
      src="${catUrl}"
      alt=""
    />
  </div>
</body>
</html>`

const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({
  viewport: { width: WIDTH, height: HEIGHT },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
})
await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(async () => {
  await document.fonts.ready
  const img = document.querySelector('img')
  if (img && !img.complete) {
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
    })
  }
})
await page.screenshot({
  path: outPath,
  type: 'png',
  clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT },
})
await browser.close()

const stat = fs.statSync(outPath)
console.log(`Wrote ${outPath} (${stat.size} bytes)`)

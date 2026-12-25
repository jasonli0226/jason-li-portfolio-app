import * as THREE from 'three'
import type { DioramaTheme } from './themePalette'

export type AnimatedCanvasHandle = {
  texture: THREE.CanvasTexture
  update: (elapsed: number) => void
  dispose: () => void
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return { canvas, ctx, texture }
}

/** Left monitor: live jas-agent terminal + streaming log output. */
export function createTerminalMonitorTexture(): AnimatedCanvasHandle {
  const { ctx, texture } = makeCanvas(512, 320)
  let lastBucket = -1

  const lines = [
    '$ jas run --profile reviewer',
    '> loading workspace: jason-li-portfolio',
    '> sandbox: bwrap (isolated)',
    '✓ 34 hidden tests passed (0.42s)',
    '✓ receipt saved: .jas/run-042.jsonl',
    '$ clawix swarm status',
    '● swarm-alpha  [3 containers]  healthy',
    '● token-budget [14.2k / 50k]   ok',
  ]

  const draw = (elapsed: number) => {
    const bucket = Math.floor(elapsed * 4)
    if (bucket === lastBucket) return
    lastBucket = bucket

    ctx.fillStyle = '#090f1c'
    ctx.fillRect(0, 0, 512, 320)

    // Title bar
    ctx.fillStyle = '#131d31'
    ctx.fillRect(0, 0, 512, 32)
    const dots = ['#ff5f56', '#ffbd2e', '#27c93f']
    dots.forEach((color, idx) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(20 + idx * 18, 16, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = '#94a3b8'
    ctx.font = 'bold 13px monospace'
    ctx.fillText('jas-agent — zsh', 82, 20)

    // Terminal lines
    ctx.font = '15px monospace'
    const visibleLines = Math.min(lines.length, ((bucket % 14) + 5))
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const y = 64 + i * 28
      if (i >= visibleLines) break
      if (line.startsWith('$')) {
        ctx.fillStyle = '#22d3ee'
      } else if (line.startsWith('✓') || line.startsWith('●')) {
        ctx.fillStyle = '#34d399'
      } else {
        ctx.fillStyle = '#cbd5e1'
      }
      ctx.fillText(line, 20, y)
    }

    // Prompt + blinking cursor
    ctx.fillStyle = '#22d3ee'
    ctx.fillText('$ _', 20, 294)
    if (bucket % 2 === 0) {
      ctx.fillStyle = '#22d3ee'
      ctx.fillRect(42, 280, 10, 16)
    }

    texture.needsUpdate = true
  }

  draw(0)
  return {
    texture,
    update: draw,
    dispose: () => texture.dispose(),
  }
}

/** Right monitor: live Clawix multi-agent swarm topology. */
export function createSwarmMonitorTexture(): AnimatedCanvasHandle {
  const { ctx, texture } = makeCanvas(512, 320)
  let lastBucket = -1

  const draw = (elapsed: number) => {
    const bucket = Math.floor(elapsed * 12)
    if (bucket === lastBucket) return
    lastBucket = bucket

    ctx.fillStyle = '#0b1020'
    ctx.fillRect(0, 0, 512, 320)

    // Header
    ctx.fillStyle = '#151c32'
    ctx.fillRect(0, 0, 512, 34)
    ctx.fillStyle = '#a855f7'
    ctx.font = 'bold 14px monospace'
    ctx.fillText('CLAWIX // SWARM ORCHESTRATOR', 18, 22)
    ctx.fillStyle = '#34d399'
    ctx.fillText('RBAC: ON', 418, 22)

    // Subtle grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)'
    ctx.lineWidth = 1
    for (let x = 0; x < 512; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, 34)
      ctx.lineTo(x, 320)
      ctx.stroke()
    }
    for (let y = 34; y < 320; y += 32) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(512, y)
      ctx.stroke()
    }

    // Center hub + orbiting agent nodes
    const cx = 256
    const cy = 178
    const nodes = [
      { label: 'PLAN', color: '#22d3ee', angle: elapsed * 0.6 },
      { label: 'CODE', color: '#a855f7', angle: elapsed * 0.6 + (Math.PI * 2) / 3 },
      { label: 'EVAL', color: '#34d399', angle: elapsed * 0.6 + (Math.PI * 4) / 3 },
    ]

    nodes.forEach((n) => {
      const nx = cx + Math.cos(n.angle) * 102
      const ny = cy + Math.sin(n.angle) * 74
      ctx.strokeStyle = n.color
      ctx.globalAlpha = 0.5
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(nx, ny)
      ctx.stroke()
      ctx.globalAlpha = 1

      ctx.fillStyle = '#0f172a'
      ctx.beginPath()
      ctx.arc(nx, ny, 24, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = n.color
      ctx.lineWidth = 2.5
      ctx.stroke()

      ctx.fillStyle = '#f8fafc'
      ctx.font = 'bold 11px monospace'
      ctx.textAlign = 'center'
      ctx.fillText(n.label, nx, ny + 4)
    })

    // Center node
    ctx.fillStyle = '#1e1b4b'
    ctx.beginPath()
    ctx.arc(cx, cy, 30, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#38bdf8'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.fillStyle = '#e0f2fe'
    ctx.font = 'bold 12px monospace'
    ctx.textAlign = 'center'
    ctx.fillText('HUB', cx, cy + 4)
    ctx.textAlign = 'left'

    // Bottom metrics bar
    ctx.fillStyle = '#94a3b8'
    ctx.font = '12px monospace'
    ctx.fillText('ISOLATION: DOCKER   AUDIT: IMMUTABLE   MCP: READY', 26, 302)

    texture.needsUpdate = true
  }

  draw(0)
  return {
    texture,
    update: draw,
    dispose: () => texture.dispose(),
  }
}

/** Hong Kong skyline & airport runway view through the studio window. */
export function createSkylineWindowTexture(
  initialTheme: DioramaTheme,
): AnimatedCanvasHandle & { setTheme: (t: DioramaTheme) => void } {
  const { ctx, texture } = makeCanvas(512, 288)
  let theme: DioramaTheme = initialTheme
  let lastBucket = -1

  const towers = [
    { x: 18, w: 36, h: 112 },
    { x: 60, w: 46, h: 158 },
    { x: 114, w: 34, h: 198, spire: true }, // IFC-like silhouette
    { x: 158, w: 50, h: 128 },
    { x: 218, w: 42, h: 175 },
    { x: 270, w: 56, h: 146 },
    { x: 336, w: 38, h: 205, spire: true }, // ICC-like silhouette
    { x: 384, w: 48, h: 132 },
    { x: 440, w: 52, h: 118 },
  ]

  const draw = (elapsed: number) => {
    const bucket = Math.floor(elapsed * 2)
    if (bucket === lastBucket) return
    lastBucket = bucket

    const grad = ctx.createLinearGradient(0, 0, 0, 288)
    if (theme === 'dark') {
      grad.addColorStop(0, '#070b1e')
      grad.addColorStop(0.58, '#132043')
      grad.addColorStop(1, '#1e2f56')
    } else {
      grad.addColorStop(0, '#60a5fa')
      grad.addColorStop(0.65, '#bae6fd')
      grad.addColorStop(1, '#e0f2fe')
    }
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 288)

    // Stars or sun glow
    if (theme === 'dark') {
      ctx.fillStyle = 'rgba(226, 232, 240, 0.7)'
      for (let i = 0; i < 28; i++) {
        const sx = (i * 73 + 19) % 496
        const sy = (i * 37 + 11) % 92
        ctx.fillRect(sx, sy, 2, 2)
      }
    } else {
      ctx.fillStyle = 'rgba(254, 249, 195, 0.85)'
      ctx.beginPath()
      ctx.arc(415, 58, 28, 0, Math.PI * 2)
      ctx.fill()
    }

    // Harbour water strip
    ctx.fillStyle = theme === 'dark' ? '#09152b' : '#38bdf8'
    ctx.fillRect(0, 236, 512, 52)

    // Towers
    towers.forEach((t, idx) => {
      const topY = 238 - t.h
      ctx.fillStyle = theme === 'dark' ? '#0c1528' : '#475569'
      ctx.fillRect(t.x, topY, t.w, t.h)

      if (t.spire) {
        ctx.fillRect(t.x + t.w / 2 - 2, topY - 22, 4, 22)
        // Aviation beacon blink
        if ((bucket + idx) % 2 === 0) {
          ctx.fillStyle = '#f43f5e'
          ctx.beginPath()
          ctx.arc(t.x + t.w / 2, topY - 24, 3.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Lit windows
      const rows = Math.floor(t.h / 14)
      const cols = Math.max(2, Math.floor((t.w - 8) / 10))
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const lit = (r * 7 + c * 13 + idx * 5) % 3 !== 0
          if (!lit) continue
          ctx.fillStyle =
            theme === 'dark'
              ? (r + c) % 4 === 0
                ? '#22d3ee'
                : '#fde68a'
              : 'rgba(224, 242, 254, 0.7)'
          ctx.fillRect(t.x + 5 + c * 10, topY + 7 + r * 14, 5, 7)
        }
      }
    })

    // Harbour shimmer lines
    ctx.fillStyle =
      theme === 'dark' ? 'rgba(34, 211, 238, 0.35)' : 'rgba(255, 255, 255, 0.45)'
    for (let i = 0; i < 14; i++) {
      const rx = ((i * 41 + bucket * 5) % 480) + 10
      const ry = 246 + (i % 4) * 10
      ctx.fillRect(rx, ry, 24, 2)
    }

    texture.needsUpdate = true
  }

  draw(0)
  return {
    texture,
    update: draw,
    setTheme: (next: DioramaTheme) => {
      if (theme === next) return
      theme = next
      lastBucket = -1
      draw(0)
    },
    dispose: () => texture.dispose(),
  }
}

/** Static framed career timeline poster (Experience station). */
export function createCareerPosterTexture(): THREE.CanvasTexture {
  const { ctx, texture } = makeCanvas(512, 256)
  ctx.fillStyle = '#0c1424'
  ctx.fillRect(0, 0, 512, 256)

  ctx.strokeStyle = '#38bdf8'
  ctx.lineWidth = 4
  ctx.strokeRect(8, 8, 496, 240)

  ctx.fillStyle = '#38bdf8'
  ctx.font = 'bold 16px monospace'
  ctx.fillText('CAREER FLIGHT PATH // 2015 – PRESENT', 26, 42)

  // Horizontal timeline track
  ctx.strokeStyle = '#1e3a5f'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(46, 136)
  ctx.lineTo(466, 136)
  ctx.stroke()

  const stops = [
    { year: '2015', org: 'Myndar', role: 'BI / Data', x: 64, color: '#94a3b8' },
    { year: '2019', org: 'Tecky', role: 'DGM / DS', x: 190, color: '#60a5fa' },
    { year: '2024', org: 'XTRA', role: 'Data Lead', x: 318, color: '#a855f7' },
    { year: '2026', org: 'AAHK', role: 'AI Mgr', x: 446, color: '#22d3ee' },
  ]

  stops.forEach((s) => {
    ctx.fillStyle = s.color
    ctx.beginPath()
    ctx.arc(s.x, 136, 11, 0, Math.PI * 2)
    ctx.fill()

    ctx.textAlign = 'center'
    ctx.fillStyle = '#f8fafc'
    ctx.font = 'bold 15px monospace'
    ctx.fillText(s.org, s.x, 108)
    ctx.fillStyle = s.color
    ctx.font = '13px monospace'
    ctx.fillText(s.year, s.x, 174)
    ctx.fillStyle = '#94a3b8'
    ctx.font = '12px monospace'
    ctx.fillText(s.role, s.x, 196)
  })
  ctx.textAlign = 'left'

  texture.needsUpdate = true
  return texture
}

/** NVIDIA DLI Instructor plaque texture (Research & Awards station). */
export function createDliPlaqueTexture(): THREE.CanvasTexture {
  const { ctx, texture } = makeCanvas(384, 224)
  ctx.fillStyle = '#0d1712'
  ctx.fillRect(0, 0, 384, 224)

  ctx.strokeStyle = '#76b900'
  ctx.lineWidth = 6
  ctx.strokeRect(10, 10, 364, 204)

  ctx.fillStyle = '#76b900'
  ctx.font = 'bold 20px sans-serif'
  ctx.fillText('NVIDIA DLI', 32, 62)

  ctx.fillStyle = '#f8fafc'
  ctx.font = 'bold 18px sans-serif'
  ctx.fillText('CERTIFIED INSTRUCTOR', 32, 108)

  ctx.fillStyle = '#cbd5e1'
  ctx.font = '15px sans-serif'
  ctx.fillText('Fundamentals of Deep Learning', 32, 146)

  ctx.fillStyle = '#f59e0b'
  ctx.font = 'bold 13px monospace'
  ctx.fillText('★ GENEVA GOLD  ·  NCTA BEST PAPER', 32, 188)

  texture.needsUpdate = true
  return texture
}

/** CUHK Information Engineering wall crest texture (About station). */
export function createCuhkPlaqueTexture(): THREE.CanvasTexture {
  const { ctx, texture } = makeCanvas(288, 340)
  ctx.fillStyle = '#171126'
  ctx.fillRect(0, 0, 288, 340)

  ctx.strokeStyle = '#d97706'
  ctx.lineWidth = 6
  ctx.strokeRect(12, 12, 264, 316)

  ctx.fillStyle = '#f59e0b'
  ctx.font = 'bold 28px serif'
  ctx.textAlign = 'center'
  ctx.fillText('CUHK', 144, 92)

  ctx.fillStyle = '#e2e8f0'
  ctx.font = 'bold 16px sans-serif'
  ctx.fillText('Information Engineering', 144, 152)

  ctx.fillStyle = '#94a3b8'
  ctx.font = '15px monospace'
  ctx.fillText('BSc  ·  MSc', 144, 200)

  ctx.fillStyle = '#34d399'
  ctx.font = '14px monospace'
  ctx.fillText('HONG KONG', 144, 272)
  ctx.textAlign = 'left'

  texture.needsUpdate = true
  return texture
}

/** Neon contact sign texture. */
export function createContactSignTexture(): THREE.CanvasTexture {
  const { ctx, texture } = makeCanvas(384, 160)
  ctx.fillStyle = '#160c1f'
  ctx.fillRect(0, 0, 384, 160)

  ctx.strokeStyle = '#f472b6'
  ctx.lineWidth = 5
  ctx.strokeRect(8, 8, 368, 144)

  ctx.fillStyle = '#f472b6'
  ctx.font = 'bold 34px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('PING ME', 192, 78)

  ctx.fillStyle = '#fbcfe8'
  ctx.font = '16px monospace'
  ctx.fillText('@jasonli0226  ·  HK', 192, 122)
  ctx.textAlign = 'left'

  texture.needsUpdate = true
  return texture
}

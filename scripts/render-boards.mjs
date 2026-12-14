// Renders the SkillSignal design boards to static HTML, so they can be screenshotted as PNGs.
// Usage: node scripts/render-boards.mjs   (writes /tmp/boards/<board>.html)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const design = JSON.parse(readFileSync('design/skillsignal.design.json', 'utf8'))
const T = design.tokens.colors
const OUT = '/tmp/boards'
mkdirSync(OUT, { recursive: true })

const mains = new Map()
const walk = (node) => {
  if (!node) return
  if (node.component) mains.set(node.id, node)
  ;(node.children || []).forEach(walk)
}
design.boards.forEach((b) => walk(b.root))

const color = (value, fallback = 'transparent') => {
  if (!value) return fallback
  if (T[value]) return T[value]
  return value
}
const px = (v) => (typeof v === 'number' ? `${v}px` : undefined)
const pad = (v) => {
  if (v === undefined) return undefined
  if (typeof v === 'number') return `${v}px`
  return v.map((n) => `${n}px`).join(' ')
}
const radius = (v) => {
  if (v === undefined) return undefined
  if (typeof v === 'number') return `${v}px`
  return v.map((n) => `${n}px`).join(' ')
}
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const TYPE = {
  display: { size: 64, weight: 700, line: 1.05, font: 'head' },
  h1: { size: 44, weight: 700, line: 1.1, font: 'head' },
  h2: { size: 32, weight: 700, line: 1.15, font: 'head' },
  h3: { size: 20, weight: 600, line: 1.3, font: 'head' },
  body: { size: 16, weight: 400, line: 1.55, font: 'body' },
  small: { size: 14, weight: 400, line: 1.45, font: 'body' },
  caption: { size: 12, weight: 600, line: 1.4, font: 'body' },
  mono: { size: 14, weight: 400, line: 1.4, font: 'mono' }
}

const ICONS = {
  chart: '<path d="M3 20h18M7 20v-6M12 20V8M17 20v-9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  check: '<path d="M4 12l5 5L20 6"/>'
}
const icon = (name, size, c) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><g>${ICONS[name] || ICONS.chart}</g></svg>`

const avatar = (w, h) => `<div style="width:${w}px;height:${h}px;border-radius:999px;background:#ffe6d9;display:flex;align-items:center;justify-content:center;flex:none">
  <svg width="${Math.round(w * 0.6)}" height="${Math.round(h * 0.6)}" viewBox="0 0 24 24" fill="#e8792f"><circle cx="12" cy="8" r="4"/><path d="M4 22a8 8 0 0116 0z"/></svg></div>`

const chartPlaceholder = (w, h) =>
  `<div style="width:${w};height:${h}px;background:#fff3ed;border-radius:8px;display:flex;align-items:flex-end;overflow:hidden">
    <svg width="100%" height="100%" viewBox="0 0 300 130" preserveAspectRatio="none">
      <path d="M0 100 L25 96 L50 92 L75 84 L100 88 L125 76 L150 72 L175 60 L200 56 L225 44 L250 38 L275 26 L300 20 L300 130 L0 130 Z" fill="#ffe6d9"/>
      <path d="M0 100 L25 96 L50 92 L75 84 L100 88 L125 76 L150 72 L175 60 L200 56 L225 44 L250 38 L275 26 L300 20" fill="none" stroke="#e8792f" stroke-width="2.5"/>
    </svg></div>`

function textStyle(node, style) {
  const s = TYPE[style] || TYPE.body
  const font = s.font === 'mono' ? "'JetBrains Mono', monospace" : s.font === 'head' ? "'Inter Tight', 'Inter', sans-serif" : "'Inter', sans-serif"
  const parts = [
    `font-family:${font}`,
    `font-size:${node.fontSize || s.size}px`,
    `font-weight:${node.weight || s.weight}`,
    `line-height:${s.line}`,
    `color:${color(node.color, T.text)}`
  ]
  if (style === 'caption') parts.push('letter-spacing:0.03em')
  if (node.align) parts.push(`text-align:${node.align === 'end' ? 'right' : node.align}`)
  if (node.w) parts.push(`width:${px(node.w)}`, 'flex:none')
  if (node.letterSpacing) parts.push(`letter-spacing:${node.letterSpacing}px`)
  return parts.join(';')
}

function boxStyle(node, parentLayout) {
  const layout = node.layout
  const parts = []
  if (layout === 'stack-h' || layout === 'stack-v') {
    parts.push('display:flex', `flex-direction:${layout === 'stack-h' ? 'row' : 'column'}`)
    if (node.gap) parts.push(`gap:${node.gap}px`)
    if (node.wrap) parts.push('flex-wrap:wrap', `row-gap:${node.rowGap || node.gap || 0}px`)
    if (node.align === 'center') parts.push('align-items:center')
    else if (node.align === 'end') parts.push('align-items:flex-end')
    else if (node.align === 'start') parts.push('align-items:flex-start')
    if (node.justify === 'between') parts.push('justify-content:space-between')
    else if (node.justify === 'center') parts.push('justify-content:center')
    else if (node.justify === 'end') parts.push('justify-content:flex-end')
  } else {
    parts.push('position:relative')
  }
  if (node.padding !== undefined) parts.push(`padding:${pad(node.padding)}`)
  if (node.fill) parts.push(`background:${color(node.fill)}`)
  if (node.stroke) {
    const c = color(node.stroke)
    const w = node.strokeWidth || 1
    if (node.strokeSides) parts.push(`border-${node.strokeSides[0]}:${w}px solid ${c}`)
    else parts.push(`border:${w}px solid ${c}`)
  }
  if (node.radius !== undefined) parts.push(`border-radius:${radius(node.radius)}`)
  if (node.overflow === undefined) parts.push('box-sizing:border-box')

  if (node.w === 'fill') {
    if (parentLayout === 'stack-h') parts.push('flex:1 1 0', 'min-width:0')
    else parts.push('width:100%', 'min-width:0')
  } else if (typeof node.w === 'number') parts.push(`width:${node.w}px`, 'flex:none')
  if (node.h === 'fill') {
    if (parentLayout === 'stack-v') parts.push('flex:1 1 0', 'min-height:0')
    else parts.push('height:100%')
  } else if (typeof node.h === 'number') parts.push(`height:${node.h}px`, 'flex:none')
  return parts.join(';')
}

function overridesFor(node) {
  const map = new Map()
  if (node.overrides) for (const [id, patch] of Object.entries(node.overrides)) map.set(id, patch)
  return map
}

function render(node, ov = new Map()) {
  if (!node || node.hidden) return ''
  if (node.instanceOf) {
    const main = mains.get(node.instanceOf)
    if (!main) return ''
    const merged = {
      ...main,
      w: node.w !== undefined ? node.w : main.w,
      h: node.h !== undefined ? node.h : main.h
    }
    return renderNode(merged, overridesFor(node), null, true)
  }
  return renderNode(node, ov)
}

function renderNode(node, ov, replace = null, isInstanceRoot = false, parentLayout = undefined) {
  const src = replace || node
  const patch = ov.get(node.id) || {}
  const type = src.type

  if (type === 'text') {
    const text = patch.text ?? src.text
    return `<div style="${textStyle(src, src.style)};${src.letterSpacing ? '' : ''}">${esc(text)}</div>`
  }

  if (type === 'icon') {
    return `<div style="display:flex;flex:none">${icon(src.icon, src.size || 16, color(src.color, T.text))}</div>`
  }

  if (type === 'divider') {
    return `<div style="height:1px;width:100%;flex:none;background:${color(src.color, T.border)}"></div>`
  }

  if (type === 'image') {
    const w = src.w === 'fill' ? '100%' : `${src.w}px`
    if (src.placeholder === 'avatar') return avatar(src.w, src.h)
    if (src.placeholder === 'chart') return chartPlaceholder(w, src.h)
    return `<div style="width:${w};height:${src.h}px;background:${T.sunken};border:1px solid ${T.border};border-radius:${radius(src.radius) || 0}"></div>`
  }

  if (type === 'input') {
    const w = src.w === 'fill' ? '100%' : `${src.w || 240}px`
    if (src.kind === 'select') {
      return `<div style="display:flex;flex-direction:column;gap:4px;width:${w};flex:none;box-sizing:border-box">
        ${src.label ? `<span style="font:600 10px 'Inter',sans-serif;letter-spacing:.1em;color:${T.muted}">${esc(src.label)}</span>` : ''}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;height:35px;padding:0 10px;box-sizing:border-box;background:${T.surface};border:1px solid ${T.border};border-radius:10px;color:${T.text};font:400 13px 'Inter',sans-serif">
          <span>${esc(src.value || src.placeholder || '')}</span><span style="color:${T.muted};font-size:10px">▾</span></div></div>`
    }
    return `<div style="display:flex;align-items:center;gap:8px;width:${w};height:38px;padding:0 12px;box-sizing:border-box;background:${T.surface};border:1px solid ${T.border};border-radius:10px;color:${T.muted};font:400 13px 'Inter',sans-serif">
      ${src.kind === 'search' ? icon('search', 15, T.muted) : ''}<span>${esc(src.placeholder || '')}</span></div>`
  }

  if (type === 'shape') {
    const parts = [`width:${src.w}px`, `height:${src.h}px`, 'flex:none', `background:${color(src.fill)}`]
    if (src.radius !== undefined) parts.push(`border-radius:${radius(src.radius)}`)
    if (src.stroke) parts.push(`border:${src.strokeWidth || 1}px solid ${color(src.stroke)}`, 'box-sizing:border-box')
    return `<div style="${parts.join(';')}"></div>`
  }

  if (type === 'frame') {
    const kids = [...(src.children || [])]
      .map((child) => {
        if (child.instanceOf) {
          const main = mains.get(child.instanceOf)
          if (!main) return ''
          const merged = {
            ...main,
            w: child.w !== undefined ? child.w : main.w,
            h: child.h !== undefined ? child.h : main.h
          }
          return renderNode(merged, overridesFor(child), null, true, src.layout)
        }
        return renderNode(child, ov, null, false, src.layout)
      })
      .join('')
    return `<div style="${boxStyle(src, parentLayout)}">${kids}</div>`
  }

  return ''
}

const html = (board) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{background:${color(board.background, T.background)}}
  body{width:${board.w}px;height:${board.h}px;overflow:hidden}
  .board{width:${board.w}px;height:${board.h}px;background:${color(board.background, T.background)};display:flex}
  .board>div{flex:1 1 auto}
</style></head><body><div class="board">${render(board.root)}</div></body></html>`

for (const board of design.boards) {
  writeFileSync(`${OUT}/${board.id}.html`, html(board))
  console.log('wrote', board.id)
}

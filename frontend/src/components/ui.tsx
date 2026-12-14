import type { ReactNode } from 'react'

type Tone = 'up' | 'flat' | 'down'

export function deltaTone(value: number): Tone {
  if (value > 0.75) return 'up'
  if (value < -0.75) return 'down'
  return 'flat'
}

export function deltaText(value: number): string {
  if (value === 0) return '0.0 pts'
  return `${value > 0 ? '+' : '−'}${Math.abs(value).toFixed(1)} pts`
}

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}

export function KpiCard({ label, value, delta }: { label: string; value: string; delta: ReactNode }) {
  return (
    <div className="card">
      <div className="kpi__label">{label}</div>
      <div className="kpi__value">{value}</div>
      <div className="kpi__delta">{delta}</div>
    </div>
  )
}

export function SkillRows({
  items,
  max = 0,
  showDelta = true
}: {
  items: { id: string; name: string; share: number; delta?: number }[]
  max?: number
  showDelta?: boolean
}) {
  const ceiling = max || Math.max(...items.map((item) => item.share), 1)
  return (
    <div className="rows">
      <div className="colhead">
        <span>Skill</span>
        <span>Share of postings</span>
        <span style={{ textAlign: 'right' }}>Share</span>
        {showDelta && <span className="badge-col" style={{ textAlign: 'right' }}>Δ 90d</span>}
      </div>
      {items.map((item) => (
        <div className="row-skill" key={item.id}>
          <span className="row-skill__name" title={item.name}>
            {item.name}
          </span>
          <div className="track">
            <div className="track__fill" style={{ width: `${Math.round((item.share / ceiling) * 100)}%` }} />
          </div>
          <span className="row-skill__value">{item.share}%</span>
          {showDelta && item.delta !== undefined && (
            <span className="badge-col">
              <Badge tone={deltaTone(item.delta)}>{deltaText(item.delta)}</Badge>
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

export function Sparkline({
  series,
  series2
}: {
  series: number[]
  series2?: number[]
}) {
  const w = 320
  const h = 110
  const pad = 6
  const all = series2 ? [...series, ...series2] : series
  const min = Math.min(...all) - 2
  const max = Math.max(...all) + 2
  const toPoints = (values: number[]) =>
    values
      .map((value, index) => {
        const x = pad + (index / (values.length - 1)) * (w - pad * 2)
        const y = h - pad - ((value - min) / (max - min)) * (h - pad * 2)
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')

  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Weekly demand trend">
      {[0.25, 0.5, 0.75].map((line) => (
        <line key={line} x1={0} x2={w} y1={h * line} y2={h * line} stroke="#e2ded8" strokeWidth="1" />
      ))}
      {series2 && <polyline points={toPoints(series2)} fill="none" stroke="#a8a29c" strokeWidth="2" />}
      <polyline points={toPoints(series)} fill="none" stroke="#e8792f" strokeWidth="2.5" />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  )
}

export function money(value: number): string {
  return `$${value.toLocaleString('en-US')}`
}

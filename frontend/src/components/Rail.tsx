export type ViewId = 'pulse' | 'roles' | 'planner' | 'jobs' | 'certs'

const items: { id: ViewId; label: string }[] = [
  { id: 'pulse', label: 'Market Pulse' },
  { id: 'roles', label: 'Role Explorer' },
  { id: 'planner', label: 'Skill Gap Planner' },
  { id: 'jobs', label: 'Job Postings' },
  { id: 'certs', label: 'Certifications' }
]

export function Rail({ view, onChange }: { view: ViewId; onChange: (view: ViewId) => void }) {
  return (
    <aside className="rail">
      <div className="rail__group">
        <div className="rail__brand">
          <span className="rail__mark">S</span>
          <span className="rail__name">SkillSignal</span>
        </div>
        <div>
          <div className="rail__label">SIGNALS</div>
          <nav className="rail__nav" aria-label="Main">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nav-item"
                aria-current={view === item.id ? 'page' : undefined}
                onClick={() => onChange(item.id)}
              >
                <span className="nav-item__dot" aria-hidden="true" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      <div className="rail__user">
        <span className="avatar">CR</span>
        <div>
          <div className="rail__user-name">Camila Rojas</div>
          <div className="rail__user-role">Junior dev · Bogotá</div>
        </div>
      </div>
    </aside>
  )
}

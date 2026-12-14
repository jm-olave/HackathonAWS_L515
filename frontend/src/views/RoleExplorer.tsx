import { useState } from 'react'
import { Badge, SkillRows } from '../components/ui'
import { dataSet, roles, skillById } from '../data/market'

export function RoleExplorer({ onAddToPlan }: { onAddToPlan: (skills: string[]) => void }) {
  const [activeId, setActiveId] = useState(roles[0].id)
  const role = roles.find((item) => item.id === activeId) ?? roles[0]

  return (
    <div className="grid grid--roles">
      <section className="card">
        <div className="card__head">
          <div>
            <h2 className="card__title">Role families</h2>
            <p className="card__sub">{dataSet.roleFamilies} families · junior postings</p>
          </div>
        </div>
        <div className="role-list">
          {roles.map((item) => (
            <button
              key={item.id}
              type="button"
              className="role-btn"
              aria-pressed={item.id === role.id}
              onClick={() => setActiveId(item.id)}
            >
              <span>
                <span className="role-btn__name">{item.name}</span>
                <br />
                <span className="role-btn__meta">{item.postings.toLocaleString('en-US')} postings</span>
              </span>
              <span className={item.growth >= 0 ? 'up' : 'down'} style={{ fontSize: 12, fontWeight: 600 }}>
                {item.growth >= 0 ? '↑' : '↓'} {Math.abs(item.growth)}%
              </span>
            </button>
          ))}
        </div>
        <p className="footnote">Growth compares this period with the previous 90 days.</p>
      </section>

      <section className="card">
        <div className="role-hero">
          <div>
            <p className="card__sub mono">ROLE PROFILE</p>
            <h2 className="role-hero__title">
              {role.name} <span className="serif-accent">junior</span>
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Badge tone={role.growth >= 0 ? 'up' : 'down'}>
              {role.growth >= 0 ? '↑' : '↓'} {Math.abs(role.growth)}% postings
            </Badge>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onAddToPlan(role.skills.slice(0, 2).map((skill) => skill.id))}
            >
              Add top two to plan
            </button>
          </div>
        </div>
        <p className="card__note">{role.summary}</p>
        <SkillRows
          items={role.skills.map((skill) => ({
            id: skill.id,
            name: skillById(skill.id).name,
            share: skill.share
          }))}
          max={80}
          showDelta={false}
        />
        <div className="card card--soft" style={{ padding: 16 }}>
          <p style={{ fontSize: 13 }}>
            The strongest pair in this family: {skillById(role.skills[0].id).name} and{' '}
            {skillById(role.skills[1].id).name}. Postings that ask for both open the higher salary band.
          </p>
        </div>
      </section>
    </div>
  )
}

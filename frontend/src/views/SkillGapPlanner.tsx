import { Badge, money } from '../components/ui'
import { dataSet, rankNextSkills, skills } from '../data/market'

export function SkillGapPlanner({
  selected,
  onToggle,
  onClear
}: {
  selected: string[]
  onToggle: (id: string) => void
  onClear: () => void
}) {
  const plan = rankNextSkills(selected).slice(0, 3)
  const rest = rankNextSkills(selected).slice(3, 6)

  return (
    <div className="grid grid--2">
      <section className="card">
        <div className="card__head">
          <div>
            <h2 className="card__title">Your current skills</h2>
            <p className="card__sub">Pick what you already use. The plan updates as you go.</p>
          </div>
          {selected.length > 0 && (
            <button type="button" className="btn btn--ghost" onClick={onClear}>
              Clear
            </button>
          )}
        </div>
        <div className="chips">
          {[...skills]
            .sort((a, b) => b.share - a.share)
            .map((skill) => (
              <button
                key={skill.id}
                type="button"
                className="chip"
                aria-pressed={selected.includes(skill.id)}
                onClick={() => onToggle(skill.id)}
              >
                {skill.name}
              </button>
            ))}
        </div>
        <p className="footnote">
          {selected.length === 0
            ? 'No skills selected yet. The plan starts from the whole market.'
            : `${selected.length} selected. Co-occurrence is measured on the same ${dataSet.postings.toLocaleString('en-US')} postings.`}
        </p>
      </section>

      <section className="card">
        <div className="card__head">
          <div>
            <h2 className="card__title">
              Learn next <span className="serif-accent">three</span> skills
            </h2>
            <p className="card__sub">Ranked by market share plus the pairs you are missing</p>
          </div>
          <Badge tone="up">Updated weekly</Badge>
        </div>

        <div className="plan">
          {plan.map((item, index) => (
            <div className="plan__item" key={item.skill.id}>
              <span className="plan__rank">{index + 1}</span>
              <div>
                <div className="plan__name">{item.skill.name}</div>
                <p className="plan__reason">{item.reason}</p>
              </div>
              <div className="plan__score">
                {item.skill.share}% of posts
                <br />
                score {item.score}
              </div>
            </div>
          ))}
        </div>

        <div className="card card--soft" style={{ padding: 16 }}>
          <p style={{ fontSize: 13 }}>
            Next in line: {rest.map((item) => item.skill.name).join(', ')}. A plan with {plan[0].skill.name} and{' '}
            {plan[1].skill.name} covers most junior postings at {money(70708)} or more.
          </p>
        </div>
        <p className="footnote">
          Score = share of postings + 0.35 × the postings that also ask for your selected skills. Every number links to
          the posting count and the date range.
        </p>
      </section>
    </div>
  )
}

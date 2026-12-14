import { Badge, KpiCard, SkillRows, Sparkline, deltaText, money } from '../components/ui'
import { certifications, dataSet, salaryBands, skills, trend } from '../data/market'

const ranked = [...skills].sort((a, b) => b.share - a.share).slice(0, 7)

export function MarketPulse() {
  const aws = skills.find((skill) => skill.id === 'aws')!
  const azure = skills.find((skill) => skill.id === 'azure')!

  return (
    <>
      <div className="grid grid--kpi">
        <KpiCard
          label="Postings analysed"
          value={dataSet.postings.toLocaleString('en-US')}
          delta={<span className="up">↑ 12% vs. last week</span>}
        />
        <KpiCard
          label="Python in junior posts"
          value="41%"
          delta={<span className="up">↑ 3.2 pts · 90 days</span>}
        />
        <KpiCard
          label="Median junior salary"
          value={money(70708)}
          delta={<span className="flat">{dataSet.payCoverage}% of posts disclose pay</span>}
        />
        <KpiCard
          label="Skills tracked"
          value={String(dataSet.skillsTracked)}
          delta={<span className="flat">Across {dataSet.roleFamilies} role families</span>}
        />
      </div>

      <div className="grid grid--2">
        <section className="card">
          <div className="card__head">
            <div>
              <h2 className="card__title">Top skills in junior postings</h2>
              <p className="card__sub">Share of {dataSet.postings.toLocaleString('en-US')} postings, with the 90-day change</p>
            </div>
            <Badge tone="flat">{dataSet.window}</Badge>
          </div>
          <SkillRows items={ranked.map((skill) => ({ id: skill.id, name: skill.name, share: skill.share, delta: skill.delta }))} />
          <p className="footnote">
            Posting volume is not hiring volume. A role may stay open for months, or be posted twice by the same company.
          </p>
        </section>

        <section className="card">
          <div className="card__head">
            <div>
              <h2 className="card__title">AWS vs Azure</h2>
              <p className="card__sub">15% of postings ask for both</p>
            </div>
          </div>
          <Sparkline series={trend.aws} series2={trend.azure} />
          <div className="compare">
            <div className="compare__cell compare__cell--lead">
              <div className="compare__value">{aws.share}%</div>
              <div className="compare__label">AWS · {deltaText(aws.delta)} in 90 days</div>
            </div>
            <div className="compare__cell">
              <div className="compare__value">{azure.share}%</div>
              <div className="compare__label">Azure · {deltaText(azure.delta)} in 90 days</div>
            </div>
          </div>
          <p className="card__note">
            AWS leads in volume. Azure stays strong in enterprise teams, and one certificate covers both.
          </p>
        </section>
      </div>

      <div className="grid grid--2">
        <section className="card">
          <div className="card__head">
            <div>
              <h2 className="card__title">Salary bands — junior developer</h2>
              <p className="card__sub">Salary.com, US only · {dataSet.payCoverage}% of postings disclose pay</p>
            </div>
            <Badge tone="flat">Sample 4,908</Badge>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Percentile</th>
                <th>Annual base</th>
                <th>Reading</th>
              </tr>
            </thead>
            <tbody>
              {salaryBands.map((band) => (
                <tr key={band.percentile}>
                  <td>{band.percentile} percentile</td>
                  <td className="num">{money(band.value)}</td>
                  <td style={{ color: 'var(--muted)', fontWeight: 400 }}>{band.reading}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="footnote">
            A single average hides company tier, location and equity. Compare the bands, not the headline number.
          </p>
        </section>

        <section className="card">
          <div className="card__head">
            <div>
              <h2 className="card__title">Certifications in demand</h2>
              <p className="card__sub">Posts that name a credential</p>
            </div>
          </div>
          <table className="table">
            <tbody>
              {certifications.slice(0, 4).map((cert) => (
                <tr key={cert.name}>
                  <td>{cert.name}</td>
                  <td className="num">{cert.share}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="card card--soft" style={{ padding: 14 }}>
            <p style={{ fontSize: 13 }}>
              Cloud credentials lead. {skills.find((skill) => skill.id === 'kubernetes')!.share}% of postings ask for
              Kubernetes, and Docker appears next to most of them.
            </p>
          </div>
          <p className="footnote">
            Refreshed {dataSet.refreshed}. Sources: job feeds for {dataSet.window}. Percentages round to the nearest point.
          </p>
        </section>
      </div>
    </>
  )
}

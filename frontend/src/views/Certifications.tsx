import { Badge } from '../components/ui'
import { certifications, dataSet } from '../data/market'

const ceiling = Math.max(...certifications.map((cert) => cert.share))

export function Certifications() {
  return (
    <section className="card">
      <div className="card__head">
        <div>
          <h2 className="card__title">Certifications by posting volume</h2>
          <p className="card__sub">
            Share of {dataSet.postings.toLocaleString('en-US')} postings that name a credential
          </p>
        </div>
        <Badge tone="up">↑ 2.1 pts in 90 days</Badge>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Credential</th>
            <th>Vendor</th>
            <th>Roles that ask for it</th>
            <th style={{ width: 220 }}>Share</th>
            <th style={{ textAlign: 'right' }}>Postings</th>
          </tr>
        </thead>
        <tbody>
          {certifications.map((cert) => (
            <tr key={cert.name}>
              <td>{cert.name}</td>
              <td style={{ fontWeight: 400 }}>{cert.vendor}</td>
              <td style={{ color: 'var(--muted)', fontWeight: 400 }}>{cert.roles}</td>
              <td>
                <div className="track">
                  <div className="track__fill" style={{ width: `${Math.round((cert.share / ceiling) * 100)}%` }} />
                </div>
              </td>
              <td className="num">
                {Math.round((dataSet.postings * cert.share) / 100).toLocaleString('en-US')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="footnote">
        A certificate is a filter, not a guarantee. It helps most when the posting already asks for the vendor's cloud,
        and the same posting also asks for Docker or CI/CD.
      </p>
    </section>
  )
}

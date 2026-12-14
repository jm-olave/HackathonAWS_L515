import { useMemo, useState } from 'react'
import { Badge, SearchIcon } from '../components/ui'
import { jobListings } from '../data/jobs'

const PAGE_SIZES = [10, 25]
const AGE_FILTERS = [
  { id: 'any', label: 'Any date', test: () => true },
  { id: 'week', label: 'Last 7 days', test: (d: number) => d <= 7 },
  { id: 'fortnight', label: 'Last 14 days', test: (d: number) => d <= 14 },
  { id: 'month', label: 'Last 30 days', test: (d: number) => d < 30 },
  { id: 'older', label: 'Older than 30 days', test: (d: number) => d >= 30 }
]

const locations = Array.from(new Set(jobListings.map((job) => job.location))).sort()

export function Jobs() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('all')
  const [age, setAge] = useState('any')
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0])
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const ageTest = AGE_FILTERS.find((item) => item.id === age)?.test ?? (() => true)
    return jobListings
      .filter((job) => (location === 'all' ? true : job.location === location))
      .filter((job) => (needle ? job.title.toLowerCase().includes(needle) : true))
      .filter((job) => (job.postedDays === null ? age === 'any' : ageTest(job.postedDays)))
      .sort((a, b) => (a.postedDays ?? 99) - (b.postedDays ?? 99) || a.title.localeCompare(b.title))
  }, [query, location, age])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(page, pageCount)
  const start = (current - 1) * pageSize
  const rows = filtered.slice(start, start + pageSize)
  const end = Math.min(start + pageSize, filtered.length)

  const reset = (change: () => void) => {
    change()
    setPage(1)
  }

  const clearFilters = () =>
    reset(() => {
      setQuery('')
      setLocation('all')
      setAge('any')
    })

  const fresh = jobListings.filter((job) => job.postedDays !== null && job.postedDays <= 7).length

  return (
    <section className="card">
      <div className="card__head">
        <div>
          <h2 className="card__title">Job postings</h2>
          <p className="card__sub">
            {jobListings.length} postings · {locations.length} locations · {fresh} added in the last 7 days
          </p>
        </div>
        <Badge tone="flat">Scraper feed · sample</Badge>
      </div>

      <div className="filters">
        <label className="search search--wide">
          <SearchIcon />
          <input
            type="search"
            value={query}
            placeholder="Search job titles"
            aria-label="Search job titles"
            onChange={(event) => reset(() => setQuery(event.target.value))}
          />
        </label>
        <label className="select">
          <span className="select__label">Location</span>
          <select value={location} onChange={(event) => reset(() => setLocation(event.target.value))}>
            <option value="all">All locations</option>
            {locations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="select">
          <span className="select__label">Posted</span>
          <select value={age} onChange={(event) => reset(() => setAge(event.target.value))}>
            {AGE_FILTERS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="select">
          <span className="select__label">Rows</span>
          <select
            value={pageSize}
            onChange={(event) => reset(() => setPageSize(Number(event.target.value)))}
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state__title">No postings match these filters</p>
          <p className="card__sub">Clear the filters to see all {jobListings.length} postings.</p>
          <button type="button" className="btn btn--secondary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <table className="table table--jobs">
            <thead>
              <tr>
                <th>Role</th>
                <th>Location</th>
                <th>Posted</th>
                <th style={{ textAlign: 'right' }}>Posting</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((job) => (
                <tr key={job.id}>
                  <td>
                    <span className="job-title">{job.title}</span>
                    <span className="job-company">{job.company}</span>
                  </td>
                  <td className="job-location">{job.location}</td>
                  <td>
                    <Badge tone={job.postedDays !== null && job.postedDays <= 7 ? 'up' : 'flat'}>
                      {job.posted.replace(/^Posted\s+/i, '')}
                    </Badge>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <a className="link-out" href={job.url} target="_blank" rel="noreferrer noopener">
                      Open posting
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pager">
            <p className="pager__count">
              Showing {start + 1}–{end} of {filtered.length}
              {filtered.length !== jobListings.length && ` (${jobListings.length} total)`}
            </p>
            <div className="pager__controls">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setPage(current - 1)}
                disabled={current === 1}
              >
                Previous
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                <button
                  key={number}
                  type="button"
                  className="page-btn"
                  aria-current={number === current ? 'page' : undefined}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setPage(current + 1)}
                disabled={current === pageCount}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      <p className="footnote">
        Data from the scraper: one record per posting, keyed by path. Location shows the first city the
        posting lists. Open posting goes to the original ad.
      </p>
    </section>
  )
}

import { useState } from 'react'
import { Rail, type ViewId } from './components/Rail'
import { SearchIcon } from './components/ui'
import { MarketPulse } from './views/MarketPulse'
import { RoleExplorer } from './views/RoleExplorer'
import { SkillGapPlanner } from './views/SkillGapPlanner'
import { Certifications } from './views/Certifications'
import { Jobs } from './views/Jobs'
import { dataSet } from './data/market'

const headers: Record<ViewId, { title: string; sub: string }> = {
  pulse: {
    title: 'Market Pulse',
    sub: `${dataSet.window} — ${dataSet.postings.toLocaleString('en-US')} postings — refreshed ${dataSet.refreshed}`
  },
  roles: {
    title: 'Role Explorer',
    sub: `${dataSet.roleFamilies} role families — skill profiles for junior postings`
  },
  planner: {
    title: 'Skill Gap Planner',
    sub: 'Your skills in, a ranked plan out — with the evidence for each step'
  },
  jobs: {
    title: 'Job Postings',
    sub: 'Every posting the scraper collects — search, filter by place and date, page through the list'
  },
  certs: {
    title: 'Certifications',
    sub: `Credential demand across ${dataSet.postings.toLocaleString('en-US')} postings`
  }
}

export default function App() {
  const [view, setView] = useState<ViewId>('pulse')
  const [selected, setSelected] = useState<string[]>(['python', 'git'])

  const toggleSkill = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    )

  const addToPlan = (ids: string[]) => {
    setSelected((current) => Array.from(new Set([...current, ...ids])))
    setView('planner')
  }

  const header = headers[view]

  return (
    <div className="app">
      <Rail view={view} onChange={setView} />
      <div className="main">
        <header className="topbar">
          <div>
            <h1 className="topbar__title">{header.title}</h1>
            <p className="topbar__sub">{header.sub}</p>
          </div>
          <div className="topbar__actions">
            <label className="search">
              <SearchIcon />
              <input type="search" placeholder="Search skills, roles" aria-label="Search skills and roles" />
            </label>
            {view === 'pulse' ? (
              <>
                <button type="button" className="btn btn--secondary" onClick={() => setView('roles')}>
                  Compare clouds
                </button>
                <button type="button" className="btn btn--primary" onClick={() => setView('planner')}>
                  Build my plan
                </button>
              </>
            ) : (
              <button type="button" className="btn btn--primary" onClick={() => setView('pulse')}>
                Back to Market Pulse
              </button>
            )}
          </div>
        </header>

        <main className="content">
          {view === 'pulse' && <MarketPulse />}
          {view === 'roles' && <RoleExplorer onAddToPlan={addToPlan} />}
          {view === 'planner' && (
            <SkillGapPlanner selected={selected} onToggle={toggleSkill} onClear={() => setSelected([])} />
          )}
          {view === 'jobs' && <Jobs />}
          {view === 'certs' && <Certifications />}
          <p className="footnote">
            SkillSignal · sample data for the demo · dictionary matching plus Amazon Bedrock for ambiguous postings.
          </p>
        </main>
      </div>
    </div>
  )
}

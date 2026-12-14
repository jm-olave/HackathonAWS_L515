export type Skill = {
  id: string
  name: string
  share: number
  delta: number
  pairs: Record<string, number>
}

type Role = {
  id: string
  name: string
  postings: number
  growth: number
  summary: string
  skills: { id: string; share: number }[]
}

type SalaryBand = { percentile: string; value: number; reading: string }

type Certification = { name: string; vendor: string; share: number; roles: string }

export const dataSet = {
  postings: 48120,
  refreshed: '12 Dec 2026',
  window: 'US · Canada · Remote',
  payCoverage: 62,
  skillsTracked: 30,
  roleFamilies: 6
}

export const trend: Record<string, number[]> = {
  aws: [24, 25, 25, 26, 26, 27, 27, 27, 28, 28, 28, 28],
  azure: [17, 17, 18, 18, 18, 19, 19, 18, 19, 19, 19, 19]
}

export const skills: Skill[] = [
  { id: 'python', name: 'Python', share: 41, delta: 3.2, pairs: { sql: 58, aws: 44, docker: 38, git: 61, ml: 71 } },
  { id: 'git', name: 'Git', share: 33, delta: 0.5, pairs: { python: 61, cicd: 57, react: 52 } },
  { id: 'aws', name: 'AWS', share: 28, delta: 1.4, pairs: { docker: 52, kubernetes: 47, python: 44, cicd: 39 } },
  { id: 'cicd', name: 'CI/CD', share: 26, delta: 0.9, pairs: { docker: 62, aws: 39, git: 57 } },
  { id: 'ml', name: 'Machine Learning', share: 25, delta: 4.6, pairs: { python: 71, sql: 44 } },
  { id: 'javascript', name: 'JavaScript', share: 24, delta: -0.7, pairs: { react: 74, git: 52, typescript: 63 } },
  { id: 'docker', name: 'Docker', share: 22, delta: 1.1, pairs: { kubernetes: 61, cicd: 62, aws: 52 } },
  { id: 'sql', name: 'SQL', share: 21, delta: -0.4, pairs: { python: 58, powerbi: 34, excel: 41, azure: 38 } },
  { id: 'azure', name: 'Azure', share: 19, delta: 0.6, pairs: { docker: 46, cicd: 44, sql: 38 } },
  { id: 'react', name: 'React', share: 18, delta: 2.2, pairs: { javascript: 74, typescript: 49, git: 52 } },
  { id: 'kubernetes', name: 'Kubernetes', share: 17, delta: -1.8, pairs: { docker: 61, aws: 47, cicd: 45 } },
  { id: 'typescript', name: 'TypeScript', share: 16, delta: 3.8, pairs: { react: 49, javascript: 63 } },
  { id: 'linux', name: 'Linux', share: 15, delta: 0.3, pairs: { aws: 41, docker: 48 } },
  { id: 'java', name: 'Java', share: 14, delta: -2.1, pairs: { sql: 41, aws: 33 } },
  { id: 'excel', name: 'Excel', share: 12, delta: -0.9, pairs: { sql: 41, powerbi: 29 } },
  { id: 'security', name: 'Security', share: 11, delta: 1.6, pairs: { aws: 37, azure: 31 } },
  { id: 'powerbi', name: 'Power BI', share: 9, delta: 1.8, pairs: { sql: 34, excel: 29 } },
  { id: 'terraform', name: 'Terraform', share: 8, delta: 2.7, pairs: { aws: 58, kubernetes: 41 } }
]

export const roles: Role[] = [
  {
    id: 'backend',
    name: 'Backend',
    postings: 12840,
    growth: 8,
    summary: 'API and service work. Python and Java lead, and cloud skills separate the higher bands.',
    skills: [
      { id: 'python', share: 46 },
      { id: 'sql', share: 38 },
      { id: 'git', share: 33 },
      { id: 'aws', share: 31 },
      { id: 'docker', share: 29 }
    ]
  },
  {
    id: 'frontend',
    name: 'Frontend',
    postings: 9210,
    growth: 5,
    summary: 'Interface work. React stays dominant, and TypeScript now appears in most React postings.',
    skills: [
      { id: 'javascript', share: 78 },
      { id: 'react', share: 62 },
      { id: 'typescript', share: 49 },
      { id: 'git', share: 44 },
      { id: 'cicd', share: 21 }
    ]
  },
  {
    id: 'data',
    name: 'Data',
    postings: 8470,
    growth: 11,
    summary: 'SQL is the entry ticket. Python and Power BI decide the salary band.',
    skills: [
      { id: 'sql', share: 71 },
      { id: 'python', share: 58 },
      { id: 'excel', share: 34 },
      { id: 'powerbi', share: 29 },
      { id: 'ml', share: 22 }
    ]
  },
  {
    id: 'devops',
    name: 'DevOps',
    postings: 5930,
    growth: 14,
    summary: 'The fastest-growing family. Docker plus one cloud is the usual junior entry.',
    skills: [
      { id: 'docker', share: 64 },
      { id: 'cicd', share: 59 },
      { id: 'linux', share: 47 },
      { id: 'aws', share: 42 },
      { id: 'kubernetes', share: 38 }
    ]
  },
  {
    id: 'qa',
    name: 'QA',
    postings: 3680,
    growth: -3,
    summary: 'Manual testing is shrinking. Automation with Python or TypeScript is the way in.',
    skills: [
      { id: 'python', share: 41 },
      { id: 'git', share: 36 },
      { id: 'sql', share: 28 },
      { id: 'cicd', share: 24 },
      { id: 'javascript', share: 18 }
    ]
  },
  {
    id: 'cloud',
    name: 'Cloud',
    postings: 4120,
    growth: 9,
    summary: 'AWS leads volume, Azure leads enterprise. Both appear together in 15% of postings.',
    skills: [
      { id: 'aws', share: 66 },
      { id: 'azure', share: 44 },
      { id: 'linux', share: 38 },
      { id: 'terraform', share: 31 },
      { id: 'security', share: 27 }
    ]
  }
]

export const salaryBands: SalaryBand[] = [
  { percentile: '25th', value: 65392, reading: 'Entry-level offers in small teams' },
  { percentile: '50th', value: 70708, reading: 'Median for the whole sample' },
  { percentile: '75th', value: 76108, reading: 'Junior role with cloud or data skills' },
  { percentile: '90th', value: 81025, reading: 'Large employers, equity excluded' }
]

export const certifications: Certification[] = [
  { name: 'AWS Solutions Architect – Associate', vendor: 'AWS', share: 34, roles: 'Cloud, Backend, DevOps' },
  { name: 'Azure Administrator AZ-104', vendor: 'Microsoft', share: 21, roles: 'Cloud, DevOps' },
  { name: 'CompTIA Security+', vendor: 'CompTIA', share: 15, roles: 'Cloud, QA' },
  { name: 'Cisco CCNA', vendor: 'Cisco', share: 11, roles: 'DevOps, QA' },
  { name: 'Google Data Analytics', vendor: 'Google', share: 7, roles: 'Data' }
]

export function skillById(id: string): Skill {
  const found = skills.find((skill) => skill.id === id)
  if (!found) throw new Error(`Unknown skill: ${id}`)
  return found
}

export type Recommendation = {
  skill: Skill
  score: number
  reason: string
  pairTotal: number
}

/** Ranks the skills the user does not have yet: market share plus co-occurrence with the skills they have. */
export function rankNextSkills(selected: string[]): Recommendation[] {
  return skills
    .filter((skill) => !selected.includes(skill.id))
    .map((skill) => {
      const pairs = selected
        .map((id) => ({ id, share: skill.pairs[id] ?? 0 }))
        .filter((pair) => pair.share > 0)
        .sort((a, b) => b.share - a.share)
      const pairTotal = pairs.reduce((sum, pair) => sum + pair.share, 0)
      const score = Math.round((skill.share + pairTotal * 0.35) * 10) / 10
      const named = pairs.slice(0, 2).map((pair) => `${skillById(pair.id).name} ${pair.share}%`)
      const reason = selected.length
        ? `${named.length ? named.join(' and ') + ' postings also ask for it. ' : ''}Appears in ${skill.share}% of junior postings.`
        : `Appears in ${skill.share}% of junior postings.`
      return { skill, score, reason, pairTotal }
    })
    .sort((a, b) => b.score - a.score)
}

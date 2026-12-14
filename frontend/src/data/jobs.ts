export type JobListing = {
  id: string
  title: string
  company: string
  location: string
  locations: string[]
  posted: string
  postedDays: number | null
  url: string
}

/** One row of the scraper feed: key = path, value = posting fields. */
export type JobFeed = Record<
  string,
  {
    location: string
    locations: string[]
    posted: string
    title: string
    url: string
  }
>

/** Sample output from the scraper. Replace it with the API response when the Lambda is ready. */
const feed: JobFeed = {
  '/job/Belen-La-Ribera/Industry---Enterprise---Global-Network---SAP-FICO---Taxes---Consultant_R00354287': {
    location: 'N/A',
    locations: ['Belen, La Ribera'],
    posted: 'Posted 30+ Days Ago',
    title: 'Industry & Enterprise - Global Network - SAP FICO & Taxes - Consultant',
    url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Industry---Enterprise---Global-Network---SAP-FICO---Taxes---Consultant_R00354287'
  },
  '/job/Belen-La-Ribera/SAP-SD-Manager_R00354238': {
    location: 'N/A',
    locations: ['Belen, La Ribera'],
    posted: 'Posted 30+ Days Ago',
    title: 'SAP SD Manager',
    url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/SAP-SD-Manager_R00354238'
  },
  '/job/Bogota-Carrera-7/Campaign-Management-Senior-Analyst---Paid-Media_R00378371': {
    location: 'N/A',
    locations: ['Bogota, Carrera 7'],
    posted: 'Posted 10 Days Ago',
    title: 'Campaign Management Senior Analyst',
    url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Campaign-Management-Senior-Analyst---Paid-Media_R00378371'
  }
}

const sample: Array<Omit<JobListing, 'id' | 'company' | 'location'>> = [
  { title: 'Data Engineer', locations: ['Bogota, Carrera 7'], posted: 'Posted 2 Days Ago', postedDays: 2, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Data-Engineer_R00381104' },
  { title: 'Frontend Developer', locations: ['Bogota, Carrera 7'], posted: 'Posted 3 Days Ago', postedDays: 3, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Frontend-Developer_R00381002' },
  { title: 'Cloud Support Engineer', locations: ['Belen, La Ribera'], posted: 'Posted 4 Days Ago', postedDays: 4, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Cloud-Support-Engineer_R00380977' },
  { title: 'QA Automation Engineer', locations: ['Bogota, Carrera 7'], posted: 'Posted 5 Days Ago', postedDays: 5, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/QA-Automation-Engineer_R00380955' },
  { title: 'Business Intelligence Analyst', locations: ['Belen, La Ribera'], posted: 'Posted 6 Days Ago', postedDays: 6, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Business-Intelligence-Analyst_R00380889' },
  { title: 'SAP ABAP Developer', locations: ['Belen, La Ribera'], posted: 'Posted 8 Days Ago', postedDays: 8, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/SAP-ABAP-Developer_R00380792' },
  { title: 'DevOps Engineer', locations: ['Bogota, Carrera 7'], posted: 'Posted 9 Days Ago', postedDays: 9, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/DevOps-Engineer_R00380741' },
  { title: 'Java Backend Developer', locations: ['Bogota, Carrera 7'], posted: 'Posted 12 Days Ago', postedDays: 12, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Java-Backend-Developer_R00380608' },
  { title: 'Machine Learning Analyst', locations: ['Belen, La Ribera'], posted: 'Posted 14 Days Ago', postedDays: 14, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Machine-Learning-Analyst_R00380512' },
  { title: 'Cybersecurity Analyst', locations: ['Bogota, Carrera 7'], posted: 'Posted 16 Days Ago', postedDays: 16, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Cybersecurity-Analyst_R00380440' },
  { title: 'Power Platform Consultant', locations: ['Belen, La Ribera'], posted: 'Posted 18 Days Ago', postedDays: 18, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Power-Platform-Consultant_R00380387' },
  { title: 'Product Owner', locations: ['Bogota, Carrera 7'], posted: 'Posted 21 Days Ago', postedDays: 21, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Product-Owner_R00380219' },
  { title: 'Test Automation Lead', locations: ['Belen, La Ribera'], posted: 'Posted 24 Days Ago', postedDays: 24, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Test-Automation-Lead_R00380126' },
  { title: 'Salesforce Developer', locations: ['Bogota, Carrera 7'], posted: 'Posted 26 Days Ago', postedDays: 26, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Salesforce-Developer_R00380055' },
  { title: 'Network Operations Analyst', locations: ['Belen, La Ribera'], posted: 'Posted 28 Days Ago', postedDays: 28, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Network-Operations-Analyst_R00379908' },
  { title: 'Scrum Master', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Scrum-Master_R00379881' },
  { title: 'AWS Solutions Architect', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/AWS-Solutions-Architect_R00379832' },
  { title: 'Service Desk Agent', locations: ['Belen, La Ribera'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Service-Desk-Agent_R00379704' },
  { title: 'Azure DevOps Consultant', locations: ['Belen, La Ribera'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Azure-DevOps-Consultant_R00379661' },
  { title: 'Kubernetes Platform Engineer', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Kubernetes-Platform-Engineer_R00379603' },
  { title: 'Functional SAP MM Consultant', locations: ['Belen, La Ribera'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Functional-SAP-MM-Consultant_R00379558' },
  { title: 'Data Analyst — Marketing', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Data-Analyst-Marketing_R00379511' },
  { title: 'Site Reliability Engineer', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Site-Reliability-Engineer_R00379447' },
  { title: 'Technical Recruiter', locations: ['Belen, La Ribera'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Technical-Recruiter_R00379390' },
  { title: 'Android Developer', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Android-Developer_R00379334' },
  { title: 'Enterprise Architect', locations: ['Belen, La Ribera'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Belen-La-Ribera/Enterprise-Architect_R00379288' },
  { title: 'Python Data Engineer', locations: ['Bogota, Carrera 7'], posted: 'Posted 30+ Days Ago', postedDays: 30, url: 'https://accenture.wd103.myworkdayjobs.com/en-US/AccentureCareers/job/Bogota-Carrera-7/Python-Data-Engineer_R00379241' }
]

const companyFromUrl = (url: string): string => {
  try {
    const host = new URL(url).hostname
    if (host.includes('accenture')) return 'Accenture'
    if (host.includes('workday')) return 'Workday'
    return host.replace(/^www\./, '')
  } catch {
    return 'Unknown'
  }
}

const daysFromPosted = (posted: string): number | null => {
  if (/30\+/i.test(posted)) return 30
  if (/today/i.test(posted)) return 0
  const match = posted.match(/(\d+)\s+days?/i)
  return match ? Number(match[1]) : null
}

const daysFor = (posted: string) => daysFromPosted(posted)

/** Normalises the scraper feed into rows the table can sort, filter and page. */
export function toListings(raw: JobFeed): JobListing[] {
  const rows = Object.entries(raw).map(([path, item]) => ({
    id: path,
    title: item.title,
    company: companyFromUrl(item.url),
    location: item.locations[0] ?? item.location,
    locations: item.locations,
    posted: item.posted,
    postedDays: daysFor(item.posted),
    url: item.url
  }))
  const extra = sample.map((item) => ({
    ...item,
    id: `/job/${item.locations[0].replace(/[\s,]+/g, '-')}/${item.url.split('/').pop() ?? item.title}`,
    company: companyFromUrl(item.url),
    location: item.locations[0]
  }))
  const seen = new Set(rows.map((row) => row.url))
  return [...rows, ...extra.filter((row) => !seen.has(row.url))]
}

/** Replace `feed` with the API response later; the view only reads `jobListings`. */
export const jobListings: JobListing[] = toListings(feed)

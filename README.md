# SkillSignal — Hackathon AWS L515

**SkillSignal** turns public job postings into a clear career decision. It answers one
question: *which three skills should I learn next to qualify for more junior roles?*

The repo holds the front end and the design file. The front end runs on sample data that
follows the team proposal. Swap in API Gateway responses when the AWS side is ready.

![Market Pulse screen](shots/pulse.png)

## What it does

| Screen | Question it answers |
| :-- | :-- |
| **Market Pulse** | What is in demand now? KPI cards, top skills with the 90-day change, AWS vs Azure, salary bands, certifications. |
| **Role Explorer** | Which skills does a junior role in this family ask for? Six role families, each with a skill profile and a share of postings. |
| **Skill Gap Planner** | What do I learn next? Pick the skills you have. The app ranks the next three and shows the evidence for each. |
| **Job Postings** | Which postings are open now? Every posting from the scraper, with search, filters, pages and a link to the ad. |
| **Certifications** | Which credentials do postings name, and for which roles? |

## Stack

- React 18 and TypeScript, built with Vite 5.
- Plain CSS with design tokens. No UI library.
- No backend in this repo. All numbers come from `frontend/src/data/market.ts`.

## Run it

```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # type check, then production build in frontend/dist
```

## Repository layout

```
frontend/
  index.html          Entry page, font links
  src/main.tsx        React root
  src/App.tsx         Shell: rail, top bar, view switch, shared state
  src/components/     Rail.tsx (left navigation), ui.tsx (badges, KPI card, skill rows, sparkline)
  src/views/          MarketPulse, RoleExplorer, SkillGapPlanner, Jobs, Certifications
  src/data/           market.ts: market sample data and rankNextSkills()
                      jobs.ts: scraper schema, adapter and the postings list
  src/styles/         tokens.css, base.css, app.css
design/               The design file as JSON (tokens, pages, boards, components)
scripts/              render-boards.mjs: turns the design JSON into HTML pages
shots/                PNGs of the app and of the five design boards
```

## How the ranking works

`rankNextSkills(selected)` in `src/data/market.ts`:

1. Drop the skills you already have.
2. For each remaining skill, add its market share to the co-occurrence share with your
   skills, weighted at 0.35.
3. Sort by that score and keep the top three.

The view shows the two strongest pairings as the reason. A skill that shares a stack with
what you know moves up, even if it is not the most common skill overall.

## The scraper feed

The teammate's scraper sends one record per posting, keyed by path:

```json
{
  "/job/Bogota-Carrera-7/Campaign-Management-Senior-Analyst---Paid-Media_R00378371": {
    "location": "N/A",
    "locations": ["Bogota, Carrera 7"],
    "posted": "Posted 10 Days Ago",
    "title": "Campaign Management Senior Analyst",
    "url": "https://accenture.wd103.myworkdayjobs.com/..."
  }
}
```

`src/data/jobs.ts` takes that shape as it is:

- `toListings(feed)` makes one row per posting, with a key, a company from the URL host, and
  the age in days from the `posted` text.
- `jobListings` is the list the Job Postings screen reads.

To go live, replace the `feed` object with the API response. Nothing in the view changes.

The screen gives you: a search on titles, a location filter, a posted-date filter, 10 or 25
rows per page, page buttons, a shown-range count, and one link per row to the original ad.
Filters reset the page to 1, and the empty state has a clear-filters button.

## Palette and type

Colour and type come from [negodex.com](https://negodex.com/). Tokens live in
`src/styles/tokens.css`.

| Token | Value | Use |
| :-- | :-- | :-- |
| `--bg-page` | `#f7f5f2` | Page background |
| `--paper` | `#ffffff` | Cards and bars |
| `--ink` | `#1b1611` | Text |
| `--muted` | `#6d6660` | Secondary text |
| `--line` | `#e2ded8` | Borders |
| `--brand` | `#e8792f` | Primary buttons, bars, highlights |
| `--brand-soft` | `#fff3ed` | Soft highlight surfaces |
| `--rail` | `#1a202c` | Left rail |
| `--success` / `--warning` / `--danger` | `#00734d` / `#946700` / `#c83438` | Trends and states |

Type: **Fraunces** for display text and italic accents, **Inter** for the interface,
**JetBrains Mono** for labels and counts.

The layout is CRM-like: a dark 240 px rail, a top bar with search and actions, KPI cards,
then tables and panels.

## Design file

The design is one file: `design/skillsignal.design.json`. It holds the tokens, two pages and
five boards. The boards use real components and instances, not drawings that look alike.

| Board | PNG |
| :-- | :-- |
| UI Kit — Components | `shots/design-components.png` |
| UI Kit — Sidebar | `shots/design-sidebar.png` |
| Dashboard — Market Pulse | `shots/design-market-pulse.png` |
| Role Explorer | `shots/design-role-explorer.png` |
| Skill Gap Planner | `shots/design-skill-gap-planner.png` |
| Job Postings | `shots/design-job-postings.png` |

The same screens are open in the Freebuff design artifact `SkillSignal — UI Kit & App Screens`,
where you can edit them. The JSON is the copy in this repo.

- **Components page** — Button, Badge, KPI card, Panel card, Nav item, and the Sidebar shell.
- **App screens page** — Market Pulse, Role Explorer, Skill Gap Planner, Job Postings. Each
  screen holds an instance of the Sidebar shell, so one edit restyles all four.

The sidebar has one main for each screen, as variants: `Shell / Sidebar / Market Pulse`,
`/ Role Explorer`, `/ Skill Gap Planner`, `/ Job Postings`. A variant carries its own active
navigation item, because an override cannot reach the labels of nested nav-item instances.

To make the PNGs again after a design change:

```bash
node scripts/render-boards.mjs   # writes /tmp/boards/<board>.html
```

Open each page, set the window to the board size, and take a screenshot. The board sizes are
1440 × 1240 for the components board, 1440 × 900 for the sidebar board, and 1440 × 1024 for the
four screens.

### Components

![UI kit — components](shots/design-components.png)

### Sidebar variants

![UI kit — sidebar](shots/design-sidebar.png)

### Market Pulse

![Market Pulse](shots/design-market-pulse.png)

### Role Explorer

![Role Explorer](shots/design-role-explorer.png)

### Skill Gap Planner

![Skill Gap Planner](shots/design-skill-gap-planner.png)

### Job Postings

![Job Postings](shots/design-job-postings.png)

In the app:

![Job Postings in the app](shots/app-job-postings.png)

## Data and legal notes

- Sample data only. It is not a live market feed.
- For the live build, use official job APIs and public feeds. Respect each source's terms of
  service and `robots.txt`. Do not scrape restricted or logged-in content.
- Keep the source URL and the retrieval date for provenance.
- Posting volume is not hiring volume. A role can stay open for months, or be posted twice by
  the same company. Pay is disclosed in about 62% of the sample, so read salary bands as
  ranges, not single numbers.

## Next steps

1. Replace `market.ts` with API Gateway calls to the Lambda extractor (dictionary matching,
   plus Amazon Bedrock for ambiguous postings).
2. Cache the aggregates in DynamoDB and refresh them on a schedule.
3. Add tests for `rankNextSkills` before it talks to real data.

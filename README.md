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
  src/views/          MarketPulse, RoleExplorer, SkillGapPlanner, Certifications
  src/data/           market.ts: sample data and rankNextSkills()
  src/styles/         tokens.css, base.css, app.css
shots/                Screenshots used in this file
```

## How the ranking works

`rankNextSkills(selected)` in `src/data/market.ts`:

1. Drop the skills you already have.
2. For each remaining skill, add its market share to the co-occurrence share with your
   skills, weighted at 0.35.
3. Sort by that score and keep the top three.

The view shows the two strongest pairings as the reason. A skill that shares a stack with
what you know moves up, even if it is not the most common skill overall.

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

The component library and the three app screens live in the SkillSignal design artifact
`SkillSignal — UI Kit & App Screens`, built with real components and instances.

- **Components page** — Button, Badge, KPI card, Panel card, Nav item, and the Sidebar shell.
- **App screens page** — Market Pulse, Role Explorer, Skill Gap Planner. Each screen holds an
  instance of the Sidebar shell, so one edit restyles all three.

The sidebar has one main for each screen, as variants: `Shell / Sidebar / Market Pulse`,
`/ Role Explorer`, `/ Skill Gap Planner`. A variant carries its own active navigation item,
because an override cannot reach the labels of nested nav-item instances.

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

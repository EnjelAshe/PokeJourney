# IT 110 Final Project Roadmap (PokeJourney)

Solo project. Roles: Project Lead/QA, Backend Lead, Frontend Lead, Documentation and Styling Lead (all me).
Time left: 4 days. Another project also needs time, so the plan below keeps this one to about 3 to 4 hours per day.

How to use: change `[ ]` to `[x]` when a task is done.

---

## Phase 1: Core development (50%)

### Setup
- [x] Laravel project with React starter kit (Inertia, TypeScript)
- [x] PostgreSQL connected, migrations run
- [x] Project pushed to GitHub

### API integration, caching, error handling (15%)
- [x] PokeAPI service class using Laravel HTTP client
- [x] 24 hour cache (reason: Pokemon data almost never changes)
- [x] Fallback JSON when the API fails
- [x] Journey page shows data from the API
- [x] Handle favorites whose Pokemon no longer exists in the API
- [x] Validation errors and success messages shown on the page
- [x] Expand fallback JSON to about 12 Pokemon per region (also used as backup demo data)

### Authentication, sessions, authorization (15%)
- [x] Register, login, logout (starter kit)
- [x] Favorites routes protected by auth middleware
- [x] Policy: users can only update or delete their own favorites
- [x] Logout button on journey and favorites pages
- [ ] Policy check tested in tinker (owner allowed, other user denied)
- [ ] Notes ready to explain cookies, sessions and requests (for report and Q&A)

### CRUD and database design (20%)
- [x] favorites table (user_id, pokemon_id, pokemon_name, note)
- [x] Unique rule: one favorite per user per Pokemon
- [x] Create, Read, Update (note), Delete working
- [x] Tested with two accounts (data isolation confirmed)

---

## Phase 2: Polish, styling, documentation (30%)

### UI, narrative, responsiveness (15%)
- [ ] Intro section explaining the story
- [ ] 3 ordered sections (Kanto, Johto, Hoenn) with their own colors
- [ ] Transition text between sections
- [ ] Short guide text or tooltips for context
- [ ] Consistent look across journey and favorites pages
- [ ] Mobile check using Chrome DevTools device mode
- [ ] Optional: light Framer Motion animations (only if time remains)

### Performance, code quality, Git history (10%)
- [x] Baseline measurements recorded (408 requests, 54.6 MB, Finish about 8 to 10 s)
- [ ] Add loading="lazy" to images
- [ ] Use smaller sprites instead of full artwork
- [ ] "Show more" button per region
- [ ] Re-measure in Chrome with the same steps, fill the "after" table
- [ ] Small, clear commits throughout (check `git log` before submitting)

### Documentation (5%)
- [ ] README.md with setup instructions (clone, composer install, npm install, .env, migrate, run)
- [ ] Test-case table (expected vs actual), file: docs/test-cases.md
- [ ] Load-time results before and after, file: docs/performance.md
- [ ] Technical implementation and challenges (examples: 408 image requests, migration ran before columns were added, adblocker hiding requests)
- [ ] Work distribution (solo, all four roles)
- [ ] Disclosure of AI tools, templates and borrowed code (starter kit, AI help)
- [ ] Final report saved as PDF named [Last_Names-Section]_FinalProject.pdf
- [ ] Report submitted to the Google Form

---

## Phase 3: Presentation (20%, individual)
- [ ] Backup data ready (fallback JSON, seeded account) in case internet fails
- [ ] Demo script written, covering: story and purpose, CRUD demo, authentication, tech stack with one challenge solved, work distribution
- [ ] Practice run under 10 minutes
- [ ] Record the demo, check audio and screen are clear
- [ ] Prepare answers: how sessions and cookies work, how the policy blocks other users, why 24 hour cache, how the fallback works

---

## Suggested 4 day schedule

| Day | This project (about 3 to 4 hours) | Other project |
|-----|-----------------------------------|---------------|
| 1 | Error handling, tinker policy test, commit. Start the story (intro and region colors) | Rest of the day |
| 2 | Finish story and transitions, optimization, re-measure, mobile check | Rest of the day |
| 3 | README, test table, report, expand fallback data, push final code to main | Rest of the day |
| 4 | Rehearse, record the demo, export report PDF, submit | Remaining time, or buffer |

If you fall behind, cut in this order: animations, extra polish, custom fonts. Never cut the story sections, before and after measurements, test table, README, or the demo.

## Before submitting
- [ ] Final code pushed to main (the brief says 1 day before the presentation, so confirm the date with the instructor for recorded demos)
- [ ] App runs from a fresh clone using only the README steps
- [ ] No secrets committed (.env is ignored by git)
- [ ] Report PDF named correctly
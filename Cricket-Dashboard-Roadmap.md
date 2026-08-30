# 🏏 Cricket Analytics Platform — Professional Roadmap
### (Football Match Center → Cricket Version | Web + Mobile)

---

## 1. Project Vision

Tumhara reference (Football Match Center) ek **sports intelligence dashboard** hai jisme:
- Live match tracking
- Match momentum / stats
- Player performance
- Pass map / visualization
- League standings

Cricket version mein yeh sab cheez cricket ki **complexity** ke hisaab se adjust hogi:
- Football = 1 score, 90 min → Cricket = 2 innings, overs, wickets, run-rate, partnerships
- Football = pass map → Cricket = wagon wheel / manhattan graph / worm graph
- Football = league table → Cricket = points table (NRR ke saath) + multiple formats (Test/ODI/T20)
- **Har tournament** = IPL, PSL, BBL, World Cup, Ashes, Bilateral series, domestic leagues — sab ek hi system mein

---

## 2. Tech Stack (Advanced full-stack ke hisaab se recommend)

### Frontend (Web)
- **Next.js 15 (App Router)** + TypeScript — SSR/ISR se live scores fast load honge
- **TailwindCSS + shadcn/ui** — dark theme dashboard (jaisa screenshot mein hai)
- **Recharts / D3.js** — momentum graphs, worm charts, manhattan charts
- **TanStack Query (React Query)** — live data polling/caching
- **Zustand** — lightweight state management

### Mobile
- **React Native (Expo)** — web ke saath 60-70% logic/components share ho sakta hai
- Shared package: `packages/core` mein API layer, types, utils — web aur mobile dono use karein (Turborepo/monorepo)
- **React Native Reanimated** — smooth graphs/animations
- **Expo Push Notifications** — wicket/six/four alerts

### Backend (Zaroori hai — direct frontend se free API hit nahi karna)
- **Node.js + Express / Fastify** ya **Next.js API Routes**
- Ye backend tumhara "middleman" hoga:
  - Free API ka rate limit bachayega (caching layer)
  - Multiple APIs combine karega (agar ek API mein data missing ho)
  - WebSocket se live updates push karega frontend ko

### Database
- **PostgreSQL** (Supabase ya Neon — free tier) — structured data: teams, players, matches, tournaments
- **Redis** (Upstash free tier) — live match cache (5-10 sec TTL), rate-limit protection

### Real-time Layer
- **Socket.io** ya **Pusher (free tier)** — live score push updates (jaise football wala LIVE badge)

### Hosting (Free tier friendly)
- Web: **Vercel**
- Backend: **Render / Railway**
- DB: **Supabase / Neon**
- Mobile: **EAS Build (Expo)** → Play Store / App Store

---

## 3. Real Cricket Data — Free API Options (Research based, Aug 2026)

| API | Free Tier | Data Coverage | Notes |
|---|---|---|---|
| **CricAPI** (cricapi.com) | <cite index="8-1">Free, up to 100,000 hits per hour</cite> | Scores, player stats, ball-by-ball | Sabse generous free limit — **main recommendation** |
| **Highlightly Cricket API** | <cite index="6-1">100 requests/day free, no credit card</cite> | <cite index="6-1">900+ leagues, 80+ countries, points tables, NRR</cite> | Achi coverage lekin daily limit kam hai |
| **RapidAPI Cricket (elitesportapi)** | <cite index="3-1">Free plan available</cite> | <cite index="3-1">Live scores, commentary, scorecards, fixtures, players, tournaments</cite> | RapidAPI marketplace ke through |
| Open-source scrapers (GitHub) | Free, self-hosted | <cite index="1-1">IPL live scores, schedule, points table, squads via scraping</cite> | Risky — unofficial, break ho sakta hai, sirf learning ke liye |

**Recommendation:** Start with **CricAPI** (best free limit for a growing project). Backend mein ek "adapter layer" banao taake baad mein Sportmonks/Roanuz (paid, professional-grade) pe switch karna easy ho — data structure decouple rakho.

⚠️ Important: Free/unofficial scraper APIs (jaise Cricbuzz scraping wale) **production app ke liye risky** hain — legal aur reliability dono issues. Learning/MVP stage ke liye theek hain, launch se pehle proper (paid) API pe move karna.

---

## 4. Core Features → Cricket Mapping

| Football Dashboard | Cricket Equivalent |
|---|---|
| Match Center (score, live badge) | Live Score Center — innings, score, overs, run rate |
| Match Momentum graph | **Worm Graph** (runs over overs) + **Manhattan Chart** (runs per over bar) |
| Key Events (goals, cards) | Key Events (wickets, boundaries, milestones — 50s/100s) |
| Match Stats (possession, shots) | Match Stats (run rate, extras, partnerships, boundary %) |
| Top Players (rating) | Top Performers (Player of the Match, batting/bowling figures) |
| Pass Map | **Wagon Wheel** (shot placement) + **Pitch Map** (bowling line/length) |
| League Standings | Points Table (with NRR) — format-wise (Test/ODI/T20) |
| Player Stats page | Player Profile — career stats across 3 formats, form graph |
| — | **Tournament Hub** (naya feature — har tournament ka apna season/schedule/squad) |

---

## 5. Database Schema (High-level)

```
Tournament (id, name, format, season, country, logo)
  └── Series (id, tournament_id, teams[], start_date, end_date)
        └── Match (id, series_id, team1, team2, venue, status, format)
              ├── Innings (id, match_id, team_id, total_runs, wickets, overs)
              │     └── BallByBall (over, ball, batsman, bowler, runs, event)
              ├── Scorecard (batting[], bowling[])
              └── MatchEvents (type: wicket/six/four/milestone, timestamp)

Team (id, name, logo, country)
Player (id, name, team_id, role, batting_style, bowling_style)
PlayerStats (player_id, format, matches, runs, avg, sr, wickets, economy)
PointsTable (tournament_id, team_id, played, won, lost, nrr, points)
```

---

## 6. Development Phases (Roadmap Timeline)

### **Phase 0 — Planning & Setup** (Week 1)
- Monorepo setup (Turborepo): `apps/web`, `apps/mobile`, `packages/core`, `apps/backend`
- CricAPI account bana ke test calls karo, response structure samjho
- Figma mein dashboard redesign (football → cricket color/layout adapt karo)

### **Phase 1 — Backend Foundation** (Week 2-3)
- Express/Fastify server + PostgreSQL schema
- CricAPI adapter layer (`/services/cricket-api.ts`)
- Redis caching for live matches
- REST endpoints: `/matches/live`, `/matches/:id`, `/tournaments`, `/players/:id`
- Basic WebSocket server for live push

### **Phase 2 — Web Dashboard Core** (Week 3-5)
- Dashboard layout (sidebar, navbar — jaisa reference image)
- Live Matches page + Match Center page
- Worm graph + Manhattan chart (Recharts)
- Points table page

### **Phase 3 — Tournaments & Players** (Week 5-7)
- Tournament hub — list of all tournaments (IPL, PSL, World Cup, etc.)
- Series/schedule view
- Player profile pages (career stats, form)
- Team pages (squad, stats)

### **Phase 4 — Mobile App** (Week 7-9)
- Expo app setup, shared logic from `packages/core`
- Core screens: Live Matches, Match Center, Tournaments, Player Profile
- Push notifications for wickets/milestones

### **Phase 5 — Advanced Analytics** (Week 9-11)
- Wagon wheel visualization (shot zones)
- Pitch map (bowling analysis)
- Head-to-head comparisons
- Prediction/analytics module (jaisa football wale ka "Predictions" tab)

### **Phase 6 — Polish & Launch** (Week 11-12)
- Auth (login/admin panel jaisa "Amjad Khan Admin" screenshot mein)
- Performance optimization (ISR, caching)
- Free API → Paid API migration plan (agar scale chahiye)
- Deploy web (Vercel), backend (Render), mobile (EAS build → stores)

---

## 7. Important Technical Notes

1. **Rate limiting**: Free APIs ka hourly/daily limit hota hai — backend caching (Redis, 30-60 sec TTL for live matches) zaroori hai warna limit khatam ho jayega.
2. **Data normalization**: Different APIs ka response format alag hota hai — apna internal schema banao, API se aaya data usme "map" karo. Isse future mein API switch karna easy hoga.
3. **Live updates**: Polling se better WebSocket/SSE hai — battery aur bandwidth dono bachta hai mobile pe.
4. **Multi-format complexity**: Test match ka data structure ODI/T20 se bohot different hai (days, sessions, follow-on) — schema flexible rakhna.
5. **Legal**: Free/scraped APIs ka data commercial use ke liye risky hai — agar app monetize karni hai to licensed API (CricAPI paid tier, Sportmonks, Roanuz) zaroori hoga.

---

## 8. Suggested First Milestone (MVP - 2 weeks mein deliverable)

Sabse pehle sirf ye banao taake momentum bane:
1. Backend: CricAPI se live matches fetch karke ek `/live` endpoint
2. Web: Live Matches list page + 1 Match Center page (score + basic scorecard)
3. Deploy on Vercel — dikhne wala kuch ho tumhare paas

Isse tumhe pata chalega API ka real response kaisa hai, phir baaki features (graphs, tournaments, mobile) uske upar build karna easy hoga.

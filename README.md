# 🏏 CricPulse — Sports Intelligence & Live Cricket Analytics Platform

![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2.15-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

> **CricPulse** is a next-generation, high-performance sports analytics dashboard engineered for live match tracking, tactical 3D fielding analysis, real-time AI win predictability modeling, and comprehensive tournament data visualizations across all cricket formats (Test, ODI, T20).

## Screenshots

> Screens below use the app's built-in demo/mock data (no live API key connected).

![Live dashboard with win predictor (demo/mock data)](screenshots/01-live-dashboard-mock-data.png)
![Worm graph and Manhattan chart analytics (demo/mock data)](screenshots/02-dashboard-analytics-mock-data.png)
![3D field and pitch placement radar (demo/mock data)](screenshots/03-3d-field-radar-mock-data.png)
![Player head-to-head comparison (demo/mock data)](screenshots/04-player-comparison-mock-data.png)
![Points table with NRR (demo/mock data)](screenshots/05-points-table-mock-data.png)

---

## ✨ Key Features

### 📡 Real-Time CricAPI Integration
- Connects directly to official **CricAPI REST API** feeds for global live scores, series standings, and scorecards.
- Supports custom user API key injection via modal dialogs with rate-limit protection and fallback mock engines.

### 🏟️ 3D Interactive Pitch & Field Placement Radar
- **Perspective Canvas**: Rendered 3D oval ground with 22-yard pitch strip, inner 30-yard circle ring, and boundary ropes.
- **11-Player Tactical Positioning**: Real-time coordinate markers for all 11 fielders (Wicket Keeper, Bowler, Slips, Covers, Mid-Off, Mid-On, Deep Fine Leg, Long-On/Off).
- **Tactical Presets**: Toggle between field layouts:
  - ⚖️ *Standard Powerplay* (2 Outfielders, 9 Inside Ring)
  - ⚔️ *Attacking Slips* (3 Slips, Gully, Short Leg)
  - 🛡️ *T20 Death Overs* (5 Boundary Protectors)
  - 🌀 *Spin Trap* (Close Catchers + Deep Boundary Outlets)

### ⚡ Live AI Win Predictor Engine
- Calculates real-time T20/ODI chase win probability percentages dynamically based on target, required run rate, remaining balls, and wickets in hand.

### 🔊 Web Audio Stadium Synthesizer
- Built-in native **HTML5 Web Audio API** sound engine emitting stadium chimes and impact thuds on:
  - 🏃 **Boundary 4**: Crisp dual-tone ascending chime
  - 🚀 **Maximum 6**: High-register celebratory chime
  - 🔴 **Wicket (W)**: Low-frequency stadium thud
  - 🪵 **Dot Ball**: Wood bat click
- Features a header **Sound On / Muted** toggle button.

### 📊 Advanced Interactive Charts
- **Worm Graph**: Over-by-over comparative scoring trajectory curves using Recharts.
- **Manhattan Chart**: Bar chart depicting runs scored per over with wicket callouts.
- **2D/3D Wagon Wheel**: Shot placement vectors mapped across 8 stadium radial sectors.
- **Pitch Length Map**: Bowling line & length spots (Yorker, Good Length, Short, Outside Off) highlighting wickets.

### 🎨 5 Dynamic Themes
Seamless theme switching via the header dropdown:
1. 🟢 **Cyber Emerald** *(Default dark cyber pitch)*
2. 🇵🇰 **PSL Green** *(Pakistan Super League stadium green)*
3. 🏆 **IPL Royal Gold** *(Luxury amber & gold tournament theme)*
4. 🔵 **Midnight Blue** *(ICC Champions sapphire blue)*
5. 🔴 **Crimson T20 Fire** *(High-octane T20 red)*

### ⚔️ Player Head-to-Head Comparison & 360° Skill Spectrum
- Side-by-side career metrics comparison tool for top international stars (Babar Azam, Virat Kohli, Shaheen Afridi, Jasprit Bumrah).
- **360° Skill Rating Modal**: Evaluates Power Index, Power Hitting, Boundary %, Consistency, and Death Clutch ratings.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + CSS Custom Variables Theme Engine
- **Charts & Visuals**: Recharts + SVG Ground Canvas
- **Icons**: Lucide React
- **Audio**: Web Audio API (Zero external sound file dependencies)
- **State & Theme**: React Context API + LocalStorage Persistence

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.17.0` or higher
- **npm** or **yarn** / **pnpm**

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/cricpulse-analytics.git
   cd cricpulse-analytics
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to access CricPulse.

---

## 📂 Project Structure

```
CRICKET/
├── src/
│   ├── app/
│   │   ├── api/cricket/live/route.ts  # CricAPI Proxy & Normalized Feed Endpoint
│   │   ├── globals.css                # Tailwind Base & 5 Theme CSS Variables
│   │   ├── layout.tsx                 # Root Layout
│   │   └── page.tsx                   # Main Dashboard & View Routing
│   ├── components/
│   │   ├── analytics/
│   │   │   ├── Field3DPitch.tsx       # 3D Interactive Pitch & Field Placement Radar
│   │   │   ├── ManhattanChart.tsx     # Over-by-over Run Bar Chart
│   │   │   ├── PitchMap.tsx           # Bowling Length Distribution Map
│   │   │   ├── WagonWheel.tsx         # 2D/3D Shot Placement Radar
│   │   │   └── WormGraph.tsx          # Innings Run Progression Curves
│   │   ├── dashboard/
│   │   │   ├── BallByBallFeed.tsx     # Live Commentary Stream
│   │   │   ├── LiveHeroMatch.tsx      # Main Live Banner & Win Predictor Bar
│   │   │   └── ScorecardView.tsx      # Comprehensive Batting & Bowling Scorecards
│   │   ├── layout/
│   │   │   ├── Header.tsx             # Navbar, Format Filter & Theme Switcher
│   │   │   └── Sidebar.tsx            # Main Navigation & League Quick Links
│   │   ├── player/
│   │   │   ├── PlayerComparison.tsx   # Head-to-Head Comparison Matrix
│   │   │   └── PlayerDrawer.tsx       # 360° Player Skill & Career Stats Modal
│   │   ├── settings/
│   │   │   └── CricApiModal.tsx       # API Key Connection Dialog
│   │   └── standings/
│   │       └── PointsTable.tsx        # Tournament NRR Standings Table
│   ├── lib/
│   │   ├── api/
│   │   │   ├── cricApiKeys.ts         # Configured CricAPI Keys
│   │   │   ├── cricketService.ts      # Data Fetcher & Ball Simulation Engine
│   │   │   └── mockData.ts            # Authentic Fallback Cricket Datasets
│   │   ├── audio/
│   │   │   └── soundEffects.ts        # Native Web Audio API Sound Synthesizer
│   │   ├── theme/
│   │   │   └── themeContext.tsx       # Dynamic Multi-Theme Provider
│   │   └── types/
│   │       └── cricket.ts             # TypeScript Models & Interfaces
├── Cricket-Dashboard-Roadmap.md       # Product Architecture & Roadmap Document
├── next.config.ts                     # Next.js Build Configuration
├── tailwind.config.ts                 # Tailwind Theme Extensions
└── package.json                       # Project Dependencies & Scripts
```

---

## 👨‍💻 Author & Credits

Designed and developed by **MUHAMMAD ASAD AKRAM**  
*AI & Machine Learning Engineer | Full-Stack Web & Mobile Developer*

- **GitHub**: [github.com](https://github.com/)
- **LinkedIn**: [linkedin.com](https://linkedin.com/)

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

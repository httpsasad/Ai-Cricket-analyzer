import { MatchDetails, PointsTableRow, Tournament, ShotVector, PitchBallSpot } from "../types/cricket";

export const MOCK_TEAMS = {
  // PSL Teams
  PZ: { id: "team-pz", name: "Peshawar Zalmi", shortName: "PZ", logo: "🟡", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#FFC700", country: "Pakistan" },
  LQ: { id: "team-lq", name: "Lahore Qalandars", shortName: "LQ", logo: "🟢", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#00FF66", country: "Pakistan" },
  KK: { id: "team-kk", name: "Karachi Kings", shortName: "KK", logo: "🔵", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#004BA0", country: "Pakistan" },
  IU: { id: "team-iu", name: "Islamabad United", shortName: "IU", logo: "🔴", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#EF4444", country: "Pakistan" },
  MS: { id: "team-ms", name: "Multan Sultans", shortName: "MS", logo: "👑", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#06B6D4", country: "Pakistan" },
  QG: { id: "team-qg", name: "Quetta Gladiators", shortName: "QG", logo: "🛡️", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#8B5CF6", country: "Pakistan" },

  // International Teams
  IND: { id: "team-ind", name: "India", shortName: "IND", logo: "🇮🇳", flagUrl: "https://flagcdn.com/w80/in.png", primaryColor: "#0052CC", country: "India" },
  PAK: { id: "team-pak", name: "Pakistan", shortName: "PAK", logo: "🇵🇰", flagUrl: "https://flagcdn.com/w80/pk.png", primaryColor: "#006600", country: "Pakistan" },
  AUS: { id: "team-aus", name: "Australia", shortName: "AUS", logo: "🇦🇺", flagUrl: "https://flagcdn.com/w80/au.png", primaryColor: "#FFC700", country: "Australia" },
  ENG: { id: "team-eng", name: "England", shortName: "ENG", logo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", flagUrl: "https://flagcdn.com/w80/gb-eng.png", primaryColor: "#CE1124", country: "England" },

  // CPL Teams
  TKR: { id: "team-tkr", name: "Trinbago Knight Riders", shortName: "TKR", logo: "👑", flagUrl: "https://flagcdn.com/w80/tt.png", primaryColor: "#CE1124", country: "West Indies" },
  GAW: { id: "team-gaw", name: "Guyana Amazon Warriors", shortName: "GAW", logo: "🏹", flagUrl: "https://flagcdn.com/w80/gy.png", primaryColor: "#009E49", country: "West Indies" },
};

export const MOCK_SHOTS_DATA: ShotVector[] = [
  { id: "s1", batsmanName: "Babar Azam", runs: 6, angleDegrees: 45, distancePercentage: 96, sector: "Third Man" },
  { id: "s2", batsmanName: "Babar Azam", runs: 4, angleDegrees: 135, distancePercentage: 88, sector: "Cover" },
  { id: "s3", batsmanName: "Babar Azam", runs: 6, angleDegrees: 210, distancePercentage: 98, sector: "Long-on" },
  { id: "s4", batsmanName: "Babar Azam", runs: 4, angleDegrees: 290, distancePercentage: 85, sector: "Square Leg" },
  { id: "s5", batsmanName: "Saim Ayub", runs: 6, angleDegrees: 180, distancePercentage: 94, sector: "Long-off" },
  { id: "s6", batsmanName: "Saim Ayub", runs: 4, angleDegrees: 240, distancePercentage: 86, sector: "Midwicket" },
];

export const MOCK_PITCH_SPOTS: PitchBallSpot[] = [
  { id: "p1", bowlerName: "Shaheen Afridi", lengthZone: "Yorker", lineZone: "Stumps", runs: 0, isWicket: true, xPercentage: 50, yPercentage: 88 },
  { id: "p2", bowlerName: "Shaheen Afridi", lengthZone: "Good Length", lineZone: "Outside Off", runs: 1, isWicket: false, xPercentage: 32, yPercentage: 65 },
  { id: "p3", bowlerName: "Shaheen Afridi", lengthZone: "Short", lineZone: "Down Leg", runs: 4, isWicket: false, xPercentage: 75, yPercentage: 35 },
];

// REAL MATCH ON AUGUST 19, 2026
export const MOCK_HERO_MATCH: MatchDetails = {
  id: "match-live-cpl-aug19",
  title: "CPL 2026 (Live Aug 19, 2026) — Trinbago Knight Riders vs Guyana Amazon Warriors",
  tournament: "Caribbean Premier League 2026",
  format: "T20",
  status: "LIVE",
  venue: "Queen's Park Oval, Port of Spain",
  startTime: "LIVE NOW (Aug 19, 2026)",
  team1: MOCK_TEAMS.TKR,
  team2: MOCK_TEAMS.GAW,
  currentInnings: 2,
  team1Innings: { teamId: MOCK_TEAMS.TKR.id, teamName: MOCK_TEAMS.TKR.name, teamShortName: MOCK_TEAMS.TKR.shortName, runs: 194, wickets: 5, overs: 20 },
  team2Innings: { teamId: MOCK_TEAMS.GAW.id, teamName: MOCK_TEAMS.GAW.name, teamShortName: MOCK_TEAMS.GAW.shortName, runs: 168, wickets: 4, overs: 17.2 },
  target: 195,
  requiredRunRate: 10.12,
  currentRunRate: 9.69,
  batsmen: [
    { id: "p-pooran", name: "Nicholas Pooran", runs: 68, balls: 34, fours: 5, sixes: 6, strikeRate: 200.00, isOnStrike: true },
    { id: "p-pollard", name: "Kieron Pollard", runs: 38, balls: 18, fours: 3, sixes: 3, strikeRate: 211.11, isOnStrike: false },
  ],
  bowler: { id: "p-tahir", name: "Imran Tahir", overs: 3.2, maidens: 0, runs: 36, wickets: 2, economy: 10.80 },
  recentBalls: ["6", "4", "1", "W", "2", "6"],
  wormData: [
    { over: 1, innings1Runs: 8, innings1Wickets: 0, innings2Runs: 10, innings2Wickets: 0 },
    { over: 5, innings1Runs: 48, innings1Wickets: 1, innings2Runs: 52, innings2Wickets: 1 },
    { over: 10, innings1Runs: 102, innings1Wickets: 2, innings2Runs: 106, innings2Wickets: 2 },
    { over: 15, innings1Runs: 154, innings1Wickets: 4, innings2Runs: 150, innings2Wickets: 3 },
    { over: 17, innings1Runs: 172, innings1Wickets: 5, innings2Runs: 168, innings2Wickets: 4 },
  ],
  manhattanData: [
    { over: 1, runs: 10, wickets: 0 },
    { over: 5, runs: 12, wickets: 0 },
    { over: 10, runs: 11, wickets: 0 },
    { over: 15, runs: 14, wickets: 1 },
    { over: 17, runs: 18, wickets: 0 },
  ],
  shotsData: MOCK_SHOTS_DATA,
  pitchData: MOCK_PITCH_SPOTS,
  commentary: [
    { id: "c17.2", over: 17, ball: 2, bowlerName: "Imran Tahir", batsmanName: "Nicholas Pooran", runs: 6, isWicket: false, isBoundary: true, boundaryType: "6", commentary: "SIX! Smashed over long-on!", timestamp: "17.2 ov" }
  ],
  scorecard: {
    team1Batting: [
      { playerId: "tkr1", playerName: "Sunil Narine", dismissalInfo: "c Hope b Pretorius", runs: 42, balls: 22, fours: 5, sixes: 2, strikeRate: 190.90 },
      { playerId: "tkr2", playerName: "Nicholas Pooran", dismissalInfo: "not out", runs: 68, balls: 34, fours: 5, sixes: 6, strikeRate: 200.00 },
    ],
    team1Bowling: [
      { playerId: "gaw1", playerName: "Imran Tahir", overs: 3.2, maidens: 0, runs: 36, wickets: 2, economy: 10.80 },
    ],
    team2Batting: [
      { playerId: "gaw3", playerName: "Shai Hope", dismissalInfo: "c Pollard b Narine", runs: 54, balls: 36, fours: 6, sixes: 2, strikeRate: 150.00 },
    ],
    team2Bowling: [
      { playerId: "tkr4", playerName: "Sunil Narine", overs: 4, maidens: 0, runs: 24, wickets: 2, economy: 6.00 },
    ],
    extrasTeam1: "12 (w 8, lb 4)", extrasTeam2: "8 (w 6, lb 2)",
    fallOfWicketsTeam1: ["1-55 (Narine, 5.2 ov)"], fallOfWicketsTeam2: ["1-68 (Hope, 7.4 ov)"]
  }
};

export const MOCK_MATCHES_LIST: MatchDetails[] = [
  MOCK_HERO_MATCH,
  {
    id: "match-completed-psl-pz",
    title: "HBL PSL Final — Peshawar Zalmi vs Multan Sultans",
    tournament: "HBL PSL 2026",
    format: "T20",
    status: "COMPLETED",
    venue: "National Bank Stadium, Karachi",
    startTime: "Official PSL Final Record",
    team1: MOCK_TEAMS.PZ,
    team2: MOCK_TEAMS.MS,
    currentInnings: 2,
    team1Innings: { teamId: MOCK_TEAMS.PZ.id, teamName: "Peshawar Zalmi", teamShortName: "PZ", runs: 201, wickets: 5, overs: 20 },
    team2Innings: { teamId: MOCK_TEAMS.MS.id, teamName: "Multan Sultans", teamShortName: "MS", runs: 186, wickets: 8, overs: 20 },
    target: 202,
    currentRunRate: 9.30,
    result: "Peshawar Zalmi won by 15 runs (PSL Champions - Babar Azam 86*)",
    batsmen: [
      { id: "babar", name: "Babar Azam (c)", runs: 86, balls: 48, fours: 9, sixes: 4, strikeRate: 179.16, isOnStrike: false },
      { id: "saim", name: "Saim Ayub", runs: 44, balls: 24, fours: 5, sixes: 3, strikeRate: 183.33, isOnStrike: false },
    ],
    bowler: { id: "wood", name: "Luke Wood", overs: 4, maidens: 0, runs: 28, wickets: 3, economy: 7.00 },
    recentBalls: ["1", "4", "W", "1", "1", "4"],
    wormData: [], manhattanData: [], shotsData: MOCK_SHOTS_DATA, pitchData: MOCK_PITCH_SPOTS, commentary: [],
    scorecard: {
      team1Batting: [
        { playerId: "babar", playerName: "Babar Azam (c)", dismissalInfo: "not out", runs: 86, balls: 48, fours: 9, sixes: 4, strikeRate: 179.16 },
        { playerId: "saim", playerName: "Saim Ayub", dismissalInfo: "c Rizwan b Willey", runs: 44, balls: 24, fours: 5, sixes: 3, strikeRate: 183.33 },
      ],
      team1Bowling: [
        { playerId: "willey", playerName: "David Willey", overs: 4, maidens: 0, runs: 38, wickets: 2, economy: 9.50 }
      ],
      team2Batting: [
        { playerId: "rizwan", playerName: "Mohammad Rizwan (c)", dismissalInfo: "c Babar b Wood", runs: 58, balls: 38, fours: 6, sixes: 2, strikeRate: 152.63 },
      ],
      team2Bowling: [
        { playerId: "wood", playerName: "Luke Wood", overs: 4, maidens: 0, runs: 28, wickets: 3, economy: 7.00 },
        { playerId: "jamal", playerName: "Aamir Jamal", overs: 4, maidens: 0, runs: 34, wickets: 2, economy: 8.50 },
      ],
      extrasTeam1: "12 (w 8, lb 4)", extrasTeam2: "9 (w 6, lb 3)",
      fallOfWicketsTeam1: ["1-88 (Saim, 8.2 ov)"], fallOfWicketsTeam2: ["1-74 (Rizwan, 9.4 ov)"]
    }
  }
];

export const MOCK_POINTS_TABLE: PointsTableRow[] = [
  { position: 1, team: MOCK_TEAMS.PZ, played: 10, won: 8, lost: 2, tied: 0, noResult: 0, netRunRate: +1.280, points: 16, recentForm: ["W", "W", "W", "W", "W"] },
  { position: 2, team: MOCK_TEAMS.MS, played: 10, won: 7, lost: 3, tied: 0, noResult: 0, netRunRate: +0.745, points: 14, recentForm: ["W", "L", "W", "W", "W"] },
  { position: 3, team: MOCK_TEAMS.LQ, played: 10, won: 6, lost: 4, tied: 0, noResult: 0, netRunRate: +0.410, points: 12, recentForm: ["L", "W", "W", "L", "W"] },
  { position: 4, team: MOCK_TEAMS.IU, played: 10, won: 5, lost: 5, tied: 0, noResult: 0, netRunRate: +0.120, points: 10, recentForm: ["W", "L", "L", "W", "L"] },
  { position: 5, team: MOCK_TEAMS.KK, played: 10, won: 3, lost: 7, tied: 0, noResult: 0, netRunRate: -0.450, points: 6, recentForm: ["L", "L", "W", "L", "L"] },
  { position: 6, team: MOCK_TEAMS.QG, played: 10, won: 1, lost: 9, tied: 0, noResult: 0, netRunRate: -1.100, points: 2, recentForm: ["L", "L", "L", "L", "L"] },
];

export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: "psl-2026",
    name: "HBL Pakistan Super League (PSL)",
    shortCode: "PSL 2026",
    country: "Pakistan 🇵🇰",
    season: "2026 (PSL Champions: Peshawar Zalmi)",
    format: "T20",
    logo: "🇵🇰",
    startDate: "Feb 14, 2026",
    endDate: "Mar 24, 2026",
    totalMatches: 34,
    teamsCount: 6,
    foundedYear: 2016,
    defendingChampion: "Peshawar Zalmi 🟡 (Babar Azam Captain)",
    defendingChampionLogo: "🟡",
    runnerUp: "Multan Sultans 👑",
    mostTitlesTeam: "Peshawar Zalmi, Islamabad United & Lahore Qalandars",
    totalSeasons: 11,
    prizeMoney: "PKR 500 Million ($1.8 Million USD)",
    currentMatches: [
      { id: "match-completed-psl-pz", team1Short: "PZ", team1Logo: "🟡", team2Short: "MS", team2Logo: "👑", score1: "201/5 (20 ov)", score2: "186/8 (20 ov)", status: "COMPLETED", venue: "National Bank Stadium, Karachi", timeOrResult: "Peshawar Zalmi Won PSL Final by 15 runs" },
    ],
    allTeams: [
      { id: "t-pz", name: "Peshawar Zalmi", shortName: "PZ", logo: "🟡", titles: 2, captain: "Babar Azam" },
      { id: "t-lq", name: "Lahore Qalandars", shortName: "LQ", logo: "🟢", titles: 2, captain: "Shaheen Afridi" },
      { id: "t-iu", name: "Islamabad United", shortName: "IU", logo: "🔴", titles: 3, captain: "Shadab Khan" },
      { id: "t-ms", name: "Multan Sultans", shortName: "MS", logo: "👑", titles: 1, captain: "Mohammad Rizwan" },
      { id: "t-kk", name: "Karachi Kings", shortName: "KK", logo: "🔵", titles: 1, captain: "Shan Masood" },
      { id: "t-qg", name: "Quetta Gladiators", shortName: "QG", logo: "🛡️", titles: 1, captain: "Rilee Rossouw" },
    ],
  },
  {
    id: "cpl-2026",
    name: "Caribbean Premier League (CPL 2026)",
    shortCode: "CPL 2026",
    country: "West Indies 🌴",
    season: "2026 (Active Season - August 2026)",
    format: "T20",
    logo: "🌴",
    startDate: "Aug 15, 2026",
    endDate: "Sep 25, 2026",
    totalMatches: 34,
    teamsCount: 6,
    foundedYear: 2013,
    defendingChampion: "Guyana Amazon Warriors 🏹",
    defendingChampionLogo: "🏹",
    runnerUp: "Trinbago Knight Riders",
    mostTitlesTeam: "Trinbago Knight Riders (4 Titles)",
    totalSeasons: 14,
    prizeMoney: "$1.0 Million USD",
    currentMatches: [
      { id: "match-live-cpl-aug19", team1Short: "TKR", team1Logo: "👑", team2Short: "GAW", team2Logo: "🏹", score1: "194/5 (20 ov)", score2: "168/4 (17.2 ov)", status: "LIVE", venue: "Queen's Park Oval, Trinidad", timeOrResult: "LIVE NOW (Aug 19, 2026) - Need 27 in 16 balls" },
    ],
    allTeams: [
      { id: "t-tkr", name: "Trinbago Knight Riders", shortName: "TKR", logo: "👑", titles: 4, captain: "Kieron Pollard" },
      { id: "t-gaw", name: "Guyana Amazon Warriors", shortName: "GAW", logo: "🏹", titles: 1, captain: "Imran Tahir" },
    ],
  },
];

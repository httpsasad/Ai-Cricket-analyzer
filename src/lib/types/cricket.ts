export type MatchFormat = "T20" | "ODI" | "TEST";
export type MatchStatus = "LIVE" | "UPCOMING" | "COMPLETED";

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  flagUrl: string;
  primaryColor: string;
  country: string;
}

export interface Player {
  id: string;
  name: string;
  role: "Batsman" | "Bowler" | "All-Rounder" | "Wicketkeeper";
  battingStyle: string;
  bowlingStyle: string;
  avatar: string;
  country: string;
  teamName: string;
  stats: {
    matches: number;
    runs: number;
    highestScore: string;
    average: number;
    strikeRate: number;
    wickets: number;
    economy: number;
    fifties: number;
    hundreds: number;
  };
}

export interface ActiveBatsman {
  id: string;
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOnStrike: boolean;
}

export interface ActiveBowler {
  id: string;
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface InningsScore {
  teamId: string;
  teamName: string;
  teamShortName: string;
  runs: number;
  wickets: number;
  overs: number;
  isDeclared?: boolean;
}

export interface BallCommentary {
  id: string;
  over: number;
  ball: number;
  bowlerName: string;
  batsmanName: string;
  runs: number;
  isWicket: boolean;
  wicketType?: string;
  isBoundary: boolean;
  boundaryType?: "4" | "6";
  commentary: string;
  timestamp: string;
}

export interface OverChartPoint {
  over: number;
  innings1Runs: number;
  innings1Wickets: number;
  innings2Runs?: number;
  innings2Wickets?: number;
}

export interface ManhattanPoint {
  over: number;
  runs: number;
  wickets: number;
}

export interface ShotVector {
  id: string;
  batsmanName: string;
  runs: 1 | 2 | 3 | 4 | 6;
  angleDegrees: number;
  distancePercentage: number;
  sector: "Fine Leg" | "Square Leg" | "Midwicket" | "Long-on" | "Long-off" | "Cover" | "Point" | "Third Man";
}

export interface PitchBallSpot {
  id: string;
  bowlerName: string;
  lengthZone: "Yorker" | "Full" | "Good Length" | "Short" | "Bouncer";
  lineZone: "Outside Off" | "Stumps" | "Down Leg";
  runs: number;
  isWicket: boolean;
  xPercentage: number;
  yPercentage: number;
}

export interface BattingScorecardRow {
  playerId: string;
  playerName: string;
  dismissalInfo: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
}

export interface BowlingScorecardRow {
  playerId: string;
  playerName: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface FullScorecard {
  team1Batting: BattingScorecardRow[];
  team1Bowling: BowlingScorecardRow[];
  team2Batting: BattingScorecardRow[];
  team2Bowling: BowlingScorecardRow[];
  extrasTeam1: string;
  extrasTeam2: string;
  fallOfWicketsTeam1: string[];
  fallOfWicketsTeam2: string[];
}

export interface MatchDetails {
  id: string;
  title: string;
  tournament: string;
  format: MatchFormat;
  status: MatchStatus;
  venue: string;
  startTime: string;
  team1: Team;
  team2: Team;
  currentInnings: 1 | 2;
  team1Innings: InningsScore;
  team2Innings?: InningsScore;
  target?: number;
  requiredRunRate?: number;
  currentRunRate: number;
  result?: string;
  batsmen: ActiveBatsman[];
  bowler: ActiveBowler;
  recentBalls: ("0" | "1" | "2" | "3" | "4" | "6" | "W" | "Nb" | "Wd")[];
  wormData: OverChartPoint[];
  manhattanData: ManhattanPoint[];
  shotsData: ShotVector[];
  pitchData: PitchBallSpot[];
  commentary: BallCommentary[];
  scorecard: FullScorecard;
}

export interface PointsTableRow {
  position: number;
  team: Team;
  played: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  netRunRate: number;
  points: number;
  recentForm: ("W" | "L" | "D")[];
}

export interface TournamentMatchSummary {
  id: string;
  team1Short: string;
  team1Logo: string;
  team2Short: string;
  team2Logo: string;
  score1: string;
  score2: string;
  status: MatchStatus;
  venue: string;
  timeOrResult: string;
}

export interface TournamentTeamSummary {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  titles: number;
  captain: string;
}

export interface Tournament {
  id: string;
  name: string;
  shortCode: string;
  country: string;
  season: string;
  format: MatchFormat;
  logo: string;
  startDate: string;
  endDate: string;
  totalMatches: number;
  teamsCount: number;
  foundedYear: number;
  defendingChampion: string;
  defendingChampionLogo: string;
  runnerUp: string;
  mostTitlesTeam: string;
  totalSeasons: number;
  prizeMoney: string;
  currentMatches: TournamentMatchSummary[];
  allTeams: TournamentTeamSummary[];
}

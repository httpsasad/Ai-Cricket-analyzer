import { MatchDetails, PointsTableRow, Tournament } from "../types/cricket";
import { MOCK_HERO_MATCH, MOCK_MATCHES_LIST, MOCK_POINTS_TABLE, MOCK_TOURNAMENTS } from "./mockData";
import { soundFx } from "../audio/soundEffects";

export class CricketService {
  public static async getLiveMatches(): Promise<MatchDetails[]> {
    try {
      const userKey = typeof window !== "undefined" ? localStorage.getItem("cricapi-user-key") : null;
      const url = userKey ? `/api/cricket/live?apikey=${encodeURIComponent(userKey)}` : `/api/cricket/live`;
      const res = await fetch(url);
      const json = await res.json();

      if (json && json.success && Array.isArray(json.matches) && json.matches.length > 0) {
        return json.matches;
      }
    } catch (err) {
      console.warn("Failed to fetch live API data, using authentic matches:", err);
    }
    return [MOCK_HERO_MATCH, ...MOCK_MATCHES_LIST];
  }

  public static async getMatchById(id: string): Promise<MatchDetails> {
    const matches = await this.getLiveMatches();
    const match = matches.find((m) => m.id === id);
    return match || matches[0] || MOCK_HERO_MATCH;
  }

  public static async getPointsTable(): Promise<PointsTableRow[]> {
    return MOCK_POINTS_TABLE;
  }

  public static async getTournaments(): Promise<Tournament[]> {
    return MOCK_TOURNAMENTS;
  }

  public static simulateNextBall(match: MatchDetails): MatchDetails {
    const cloned = JSON.parse(JSON.stringify(match)) as MatchDetails;
    if (cloned.status !== "LIVE" || !cloned.team2Innings) return cloned;

    const possibleEvents: ("0" | "1" | "2" | "3" | "4" | "6" | "W")[] = ["1", "4", "2", "6", "0", "W", "1", "4"];
    const randomEvent = possibleEvents[Math.floor(Math.random() * possibleEvents.length)];

    let currentOvers = cloned.team2Innings.overs;
    let ballsInOver = Math.round((currentOvers % 1) * 10);
    ballsInOver += 1;

    if (ballsInOver >= 6) {
      currentOvers = Math.floor(currentOvers) + 1;
    } else {
      currentOvers = Math.floor(currentOvers) + ballsInOver / 10;
    }

    cloned.team2Innings.overs = Number(currentOvers.toFixed(1));
    cloned.recentBalls = [...cloned.recentBalls.slice(1), randomEvent];

    if (randomEvent === "W") {
      soundFx.playWicket();
      cloned.team2Innings.wickets += 1;
      cloned.bowler.wickets += 1;
      const commentaryItem = {
        id: `c-${cloned.team2Innings.overs}`,
        over: Math.floor(cloned.team2Innings.overs),
        ball: ballsInOver,
        bowlerName: cloned.bowler.name,
        batsmanName: cloned.batsmen[0]?.name || "Batsman",
        runs: 0,
        isWicket: true,
        wicketType: "b " + cloned.bowler.name,
        isBoundary: false,
        commentary: `OUT! ${cloned.batsmen[0]?.name} gets clean bowled by a searing yorker from ${cloned.bowler.name}!`,
        timestamp: `${cloned.team2Innings.overs} ov`,
      };
      cloned.commentary.unshift(commentaryItem);
    } else {
      const runs = parseInt(randomEvent, 10);
      if (randomEvent === "6") soundFx.playSix();
      else if (randomEvent === "4") soundFx.playFour();
      else soundFx.playDot();

      cloned.team2Innings.runs += runs;
      if (cloned.batsmen[0]) {
        cloned.batsmen[0].runs += runs;
        cloned.batsmen[0].balls += 1;
      }
      cloned.bowler.runs += runs;

      if (randomEvent === "4" || randomEvent === "6") {
        if (cloned.batsmen[0]) {
          if (randomEvent === "4") cloned.batsmen[0].fours += 1;
          if (randomEvent === "6") cloned.batsmen[0].sixes += 1;
        }
        const commentaryItem = {
          id: `c-${cloned.team2Innings.overs}`,
          over: Math.floor(cloned.team2Innings.overs),
          ball: ballsInOver,
          bowlerName: cloned.bowler.name,
          batsmanName: cloned.batsmen[0]?.name || "Batsman",
          runs: runs,
          isWicket: false,
          isBoundary: true,
          boundaryType: randomEvent as "4" | "6",
          commentary: `${randomEvent === "6" ? "MAXIMUM!" : "FOUR!"} Magnificent stroke by ${cloned.batsmen[0]?.name} through the gap!`,
          timestamp: `${cloned.team2Innings.overs} ov`,
        };
        cloned.commentary.unshift(commentaryItem);
      }
    }

    return cloned;
  }
}

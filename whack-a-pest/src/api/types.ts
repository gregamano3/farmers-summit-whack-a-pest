export interface Player {
  id: string;
  displayName: string;
  farmName: string | null;
}

export interface PlayerStats {
  totalPestsWhacked: number;
  totalPoints: number;
  personalBest: number;
  gamesPlayed: number;
}

export interface LeaderboardEntry {
  rank: number;
  playerId: string;
  displayName: string;
  farmName: string | null;
  score: number;
  isCurrentPlayer: boolean;
}

export interface SubmitScoreResult {
  score: number;
  rank: number;
  pestsWhacked: number;
}

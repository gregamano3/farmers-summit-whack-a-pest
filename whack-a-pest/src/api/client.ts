import type {
  LeaderboardEntry,
  Player,
  PlayerStats,
  SubmitScoreResult,
} from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  createPlayer(displayName: string, farmName?: string) {
    return request<Player>("/api/players", {
      method: "POST",
      body: JSON.stringify({ displayName, farmName: farmName || null }),
    });
  },

  getStats(playerId: string) {
    return request<PlayerStats>(`/api/players/${playerId}/stats`);
  },

  submitScore(playerId: string, score: number, pestsWhacked: number) {
    return request<SubmitScoreResult>("/api/scores", {
      method: "POST",
      body: JSON.stringify({ playerId, score, pestsWhacked }),
    });
  },

  getLeaderboard(limit = 10, playerId?: string) {
    const params = new URLSearchParams({ limit: String(limit) });
    if (playerId) params.set("playerId", playerId);
    return request<LeaderboardEntry[]>(`/api/leaderboard?${params}`);
  },

  getLeaderboardAround(playerId: string) {
    return request<{ entries: LeaderboardEntry[]; currentPlayerRank: number | null }>(
      `/api/leaderboard/around/${playerId}`
    );
  },

  resetAllScores() {
    return request<{ message: string }>("/api/scores/reset", { method: "POST" });
  },

  resetPlayerScores(playerId: string) {
    return request<{ message: string }>(`/api/players/${playerId}/scores/reset`, {
      method: "POST",
    });
  },
};

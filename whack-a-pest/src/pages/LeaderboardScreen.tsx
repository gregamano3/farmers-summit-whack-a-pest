import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api } from "../api/client";
import type { LeaderboardEntry } from "../api/types";
import { SettingsButton } from "../components/SettingsButton";
import { usePlayer } from "../context/PlayerContext";

export function LeaderboardScreen() {
  const { player } = usePlayer();
  const location = useLocation();
  const state = location.state as { score?: number; rank?: number } | null;
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = useCallback(() => {
    setLoading(true);
    api
      .getLeaderboard(10, player?.id)
      .then(setEntries)
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, [player?.id]);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3;

  return (
    <>
      <header className="fixed top-0 left-0 z-50 flex h-20 w-full items-center justify-between border-b-2 border-secondary/10 bg-surface px-4 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:px-12">
        <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">Whack-a-Pest</h1>
        <SettingsButton className="text-primary" onLeaderboardReset={loadLeaderboard} />
      </header>

      <main className="mx-auto mt-28 max-w-[1280px] px-4 pb-32 md:px-12">
        {state?.score !== undefined && (
          <div className="mb-6 rounded-xl border-2 border-secondary bg-secondary-container/30 p-4 text-center">
            <p className="font-display text-lg text-primary">
              Your last round: <strong>{state.score}</strong> points
              {state.rank ? ` · Rank #${state.rank}` : ""}
            </p>
          </div>
        )}

        <div className="mb-10 flex flex-col items-center">
          <div className="relative mb-6 -rotate-1 rounded-xl border-[6px] border-surface-container-highest bg-tertiary p-6 text-on-tertiary-container shadow-[0_8px_0_0_rgba(67,40,24,0.2)]">
            <span className="absolute -top-4 -left-4 rounded-full bg-secondary px-4 py-1 text-sm font-semibold text-on-secondary shadow-md">
              SEASON 1
            </span>
            <h2 className="text-center font-display text-4xl font-bold uppercase tracking-tight text-on-tertiary-container">
              Leaderboard
            </h2>
            <div className="mt-2 flex items-center justify-center gap-4">
              <span className="material-symbols-outlined text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
                workspace_premium
              </span>
              <p className="text-sm font-semibold text-tertiary-fixed">THE ELITE EXTERMINATORS</p>
              <span className="material-symbols-outlined text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
                workspace_premium
              </span>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-on-surface-variant">Loading leaderboard...</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-12">
              {podiumOrder.map((entry) => {
                const isFirst = entry.rank === 1;
                const isSecond = entry.rank === 2;
                return (
                  <div
                    key={entry.playerId}
                    className={`relative rounded-xl border-2 p-6 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] transition-all hover:-translate-y-1 ${
                      isFirst
                        ? "order-1 scale-105 border-secondary bg-secondary-container shadow-[0_6px_0_0_#7c5800] md:order-2"
                        : isSecond
                          ? "order-2 self-end bg-surface-container md:order-1"
                          : "order-3 self-end bg-surface-container"
                    } ${entry.isCurrentPlayer ? "ring-2 ring-secondary-container" : ""}`}
                  >
                    <div className="mt-8 text-center">
                      <span
                        className={`rounded-full px-3 py-0.5 text-sm font-semibold ${
                          isFirst
                            ? "bg-secondary text-on-secondary"
                            : isSecond
                              ? "bg-slate-300 text-on-surface"
                              : "bg-orange-400 text-white"
                        }`}
                      >
                        {isFirst ? "CHAMPION" : `#${entry.rank}`}
                      </span>
                      <h3 className={`mt-2 font-display font-bold ${isFirst ? "text-2xl" : "text-xl"}`}>
                        {entry.displayName}
                        {entry.isCurrentPlayer && " (You)"}
                      </h3>
                      <p className="text-sm text-on-surface-variant">{entry.farmName ?? "—"}</p>
                      <div
                        className={`mt-4 inline-block rounded-lg px-4 py-2 ${
                          isFirst ? "bg-secondary text-white" : "bg-tertiary-container"
                        }`}
                      >
                        <span className="font-display text-2xl">{entry.score.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="lg:col-span-8">
              <div className="chalkboard relative rounded-xl border-[10px] border-[#432818] p-6 shadow-2xl md:p-8">
                <h4 className="mb-6 border-b-2 border-white/20 pb-4 font-display text-2xl text-white">
                  Top Farm Hands
                </h4>
                <div className="space-y-4">
                  {rest.map((entry) => (
                    <div
                      key={entry.playerId}
                      className={`flex items-center justify-between rounded-lg p-3 transition-colors ${
                        entry.isCurrentPlayer
                          ? "border-2 border-secondary-container/30 bg-white/10"
                          : "hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-8 font-display text-xl ${
                            entry.isCurrentPlayer ? "text-secondary-container" : "text-white/40"
                          }`}
                        >
                          {entry.rank}
                        </span>
                        <div>
                          <p
                            className={`font-semibold ${
                              entry.isCurrentPlayer ? "text-secondary-container" : "text-white"
                            }`}
                          >
                            {entry.displayName}
                            {entry.isCurrentPlayer && " (You)"}
                          </p>
                          <p className="text-sm text-white/60">{entry.farmName ?? "—"}</p>
                        </div>
                      </div>
                      <span
                        className={`font-display text-xl ${
                          entry.isCurrentPlayer ? "text-secondary-container" : "text-white"
                        }`}
                      >
                        {entry.score.toLocaleString()}
                      </span>
                    </div>
                  ))}
                  {rest.length === 0 && entries.length <= 3 && (
                    <p className="text-white/60">Play a round to climb the ranks!</p>
                  )}
                </div>
              </div>
            </section>

            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="relative overflow-hidden rounded-xl border-2 border-[#432818]/10 bg-surface-container p-6 shadow-[0_4px_0_0_rgba(67,40,24,0.1)]">
                <h5 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-primary">
                  <span className="material-symbols-outlined">agriculture</span> Your Harvest
                </h5>
                <PlayerStatsSidebar key={entries.length} />
              </div>
              <Link
                to="/play"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary py-4 font-display text-lg text-on-primary shadow-[0_6px_0_0_#0a2109] transition-all hover:bg-primary-container active:translate-y-1"
              >
                <span className="material-symbols-outlined">sports_esports</span>
                Play Again
              </Link>
              <Link
                to="/farm"
                className="flex items-center justify-center gap-2 rounded-xl bg-secondary-container py-4 font-display text-lg text-on-secondary-container shadow-[0_6px_0_0_#7c5800] transition-all active:translate-y-1"
              >
                <span className="material-symbols-outlined">agriculture</span>
                Back to Farm
              </Link>
            </aside>
          </div>
        )}
      </main>
    </>
  );
}

function PlayerStatsSidebar() {
  const { player } = usePlayer();
  const [stats, setStats] = useState({
    totalPestsWhacked: 0,
    totalPoints: 0,
    personalBest: 0,
  });

  useEffect(() => {
    if (!player) return;
    api.getStats(player.id).then(setStats).catch(() => {});
  }, [player]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between border-b border-secondary/10 py-2">
        <span className="text-sm font-semibold text-on-surface-variant">Pests Whacked</span>
        <span className="font-display text-lg text-primary">{stats.totalPestsWhacked.toLocaleString()}</span>
      </div>
      <div className="flex justify-between border-b border-secondary/10 py-2">
        <span className="text-sm font-semibold text-on-surface-variant">Total Points</span>
        <span className="font-display text-lg text-primary">{stats.totalPoints.toLocaleString()}</span>
      </div>
      <div className="flex justify-between py-2">
        <span className="text-sm font-semibold text-on-surface-variant">Personal Best</span>
        <span className="font-display text-lg text-secondary">{stats.personalBest.toLocaleString()}</span>
      </div>
    </div>
  );
}

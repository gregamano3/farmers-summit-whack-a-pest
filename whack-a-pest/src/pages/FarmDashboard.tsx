import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import type { PlayerStats } from "../api/types";
import { SettingsButton } from "../components/SettingsButton";
import { usePlayer } from "../context/PlayerContext";

export function FarmDashboard() {
  const { player } = usePlayer();
  const [stats, setStats] = useState<PlayerStats | null>(null);

  useEffect(() => {
    if (!player) return;
    api.getStats(player.id).then(setStats).catch(() => setStats(null));
  }, [player]);

  return (
    <>
      <header className="z-50 flex h-20 w-full items-center justify-between border-b-2 border-secondary/10 bg-surface px-4 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:px-12">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-3xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
            agriculture
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary">Whack-a-Pest</h1>
        </div>
        <SettingsButton
          className="text-on-surface-variant"
          onLeaderboardReset={() => {
            if (player) api.getStats(player.id).then(setStats).catch(() => setStats(null));
          }}
        />
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-10 pb-32 md:px-12">
        <section className="mb-10">
          <h2 className="font-display text-3xl text-primary">
            {player ? `${player.displayName}'s Golden Acres` : "My Golden Acres"}
          </h2>
          <p className="text-lg text-on-surface-variant">
            Manage your farm&apos;s defense and optimize your harvesting tools.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="flex min-h-[400px] flex-col rounded-xl border-2 border-[#43281810] bg-surface-container-low p-6 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
                <span className="material-symbols-outlined">map</span>
                Farm Overview
              </h3>
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
                LEVEL {Math.min(99, Math.floor((stats?.gamesPlayed ?? 0) / 2) + 1)}
              </span>
            </div>
            <div
              className="relative flex-grow overflow-hidden rounded-lg border-2 border-[#43281820]"
              style={{
                background: "linear-gradient(135deg, #a1d494 0%, #2d5a27 50%, #154212 100%)",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-lg border-2 border-[#43281820] bg-white/90 px-4 py-2 backdrop-blur">
                <p className="text-sm font-semibold text-primary">
                  Current Threat: <span className="text-secondary">Mole Invasion</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border-4 border-white bg-tertiary-container p-6 text-center text-white shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:col-span-4">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest">Total Pests Whacked</h3>
            <div className="mb-4 rounded-xl border-2 border-white/20 bg-white/10 px-6 py-4 font-display text-6xl tabular-nums text-on-tertiary-container">
              {(stats?.totalPestsWhacked ?? 0).toLocaleString()}
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                trending_up
              </span>
              {stats?.gamesPlayed ?? 0} GAMES PLAYED
            </div>
          </div>

          <div className="rounded-xl border-2 border-[#43281810] bg-surface-container p-6 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:col-span-4">
            <h3 className="mb-4 font-display text-xl font-semibold text-primary">Farm Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm font-semibold">Harvest Health</span>
                  <span className="font-bold text-primary">
                    {Math.min(100, 50 + (stats?.gamesPlayed ?? 0) * 5)}%
                  </span>
                </div>
                <div className="h-4 overflow-hidden rounded-full border border-[#43281810] bg-surface-container-highest">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${Math.min(100, 50 + (stats?.gamesPlayed ?? 0) * 5)}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="rounded-lg border border-[#43281810] bg-white/50 p-3">
                  <p className="text-xs text-on-surface-variant">Personal Best</p>
                  <p className="text-lg font-bold text-primary">{(stats?.personalBest ?? 0).toLocaleString()}</p>
                </div>
                <div className="rounded-lg border border-[#43281810] bg-white/50 p-3">
                  <p className="text-xs text-on-surface-variant">Games</p>
                  <p className="text-lg font-bold text-secondary">{stats?.gamesPlayed ?? 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border-2 border-[#43281810] bg-surface-container-high p-6 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:col-span-8">
            <div className="mb-6 flex items-end justify-between">
              <h3 className="font-display text-xl font-semibold text-primary">Farm Tools</h3>
              <Link to="/shop" className="text-sm font-bold text-primary hover:underline">
                View Shop
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-[#43281820] bg-white p-4 transition-colors hover:border-primary">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border-b-4 border-secondary/30 bg-secondary-container">
                  <img src="/assets/mallet.png" alt="Mallet" className="h-12 w-12 object-contain" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-primary">Wooden Mallet</h4>
                  <p className="text-xs text-on-surface-variant">Equipped</p>
                </div>
                <span className="material-symbols-outlined text-primary-container">check_circle</span>
              </div>
              <div className="flex items-center gap-4 rounded-xl border-2 border-dashed border-[#43281820] bg-surface-dim/30 p-4 opacity-70">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border-b-4 border-[#43281820] bg-surface-container-highest">
                  <span className="material-symbols-outlined text-3xl text-on-surface-variant">flare</span>
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-on-surface-variant">Sonic Whacker</h4>
                  <p className="text-xs text-on-surface-variant">Unlocks at Level 15</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">lock</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/play"
            className="chunky-button flex items-center gap-3 rounded-2xl bg-secondary px-10 py-5 font-display text-xl text-white shadow-[0_6px_0_0_#5e4200]"
          >
            <span className="material-symbols-outlined text-3xl">sports_esports</span>
            START WHACKING
          </Link>
        </div>
      </main>
    </>
  );
}

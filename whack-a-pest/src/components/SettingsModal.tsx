import { useState } from "react";
import { api } from "../api/client";
import { usePlayer } from "../context/PlayerContext";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  onLeaderboardReset?: () => void;
}

export function SettingsModal({ open, onClose, onLeaderboardReset }: SettingsModalProps) {
  const { player } = usePlayer();
  const [busy, setBusy] = useState<"all" | "mine" | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const resetAll = async () => {
    if (!window.confirm("Clear every score on the leaderboard? This cannot be undone.")) return;
    setBusy("all");
    setError("");
    setMessage("");
    try {
      await api.resetAllScores();
      setMessage("Leaderboard cleared. Fresh start for everyone!");
      onLeaderboardReset?.();
    } catch {
      setError("Could not reset scores. Is the API running?");
    } finally {
      setBusy(null);
    }
  };

  const resetMine = async () => {
    if (!player) return;
    if (!window.confirm("Clear all of your saved scores?")) return;
    setBusy("mine");
    setError("");
    setMessage("");
    try {
      await api.resetPlayerScores(player.id);
      setMessage("Your scores were cleared.");
      onLeaderboardReset?.();
    } catch {
      setError("Could not reset your scores.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-tertiary/20 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border-2 border-secondary/20 bg-surface-container p-8 shadow-[0_8px_0_0_rgba(67,40,24,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-primary">Settings</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 hover:bg-surface-container-high"
            aria-label="Close settings"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-on-surface-variant">
            Leaderboard
          </h3>
          <p className="text-sm text-on-surface-variant">
            Remove all saved scores so the board only shows real games played from now on.
          </p>
          <button
            type="button"
            disabled={busy !== null}
            onClick={resetAll}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-error/30 bg-error-container py-3 font-semibold text-on-error-container transition-all hover:opacity-90 active:translate-y-0.5 disabled:opacity-50"
          >
            <span className="material-symbols-outlined">delete_sweep</span>
            {busy === "all" ? "Resetting..." : "Reset all scores"}
          </button>
          {player && (
            <button
              type="button"
              disabled={busy !== null}
              onClick={resetMine}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-secondary/20 bg-surface-container-high py-3 font-semibold text-secondary transition-all hover:bg-surface-container-highest active:translate-y-0.5 disabled:opacity-50"
            >
              <span className="material-symbols-outlined">person_remove</span>
              {busy === "mine" ? "Resetting..." : "Reset my scores only"}
            </button>
          )}
        </section>

        {message && <p className="mt-4 text-sm text-primary">{message}</p>}
        {error && <p className="mt-4 text-sm text-error">{error}</p>}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-primary py-3 font-semibold text-on-primary shadow-[0_4px_0_0_#0a2109] active:translate-y-0.5"
        >
          Done
        </button>
      </div>
    </div>
  );
}

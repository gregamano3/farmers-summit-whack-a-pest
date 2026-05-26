import { useState, type FormEvent } from "react";
import { usePlayer } from "../context/PlayerContext";

export function PlayerSetupModal() {
  const { needsSetup, register } = usePlayer();
  const [displayName, setDisplayName] = useState("");
  const [farmName, setFarmName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!needsSetup) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setError("Please enter your farmer name.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await register(displayName.trim(), farmName.trim() || undefined);
    } catch {
      setError("Could not register. Is the API running?");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-tertiary/20 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border-2 border-secondary/20 bg-surface-container p-8 shadow-[0_8px_0_0_rgba(67,40,24,0.15)]">
        <h2 className="font-display text-2xl font-bold text-primary">Welcome, Farmer!</h2>
        <p className="mt-2 text-on-surface-variant">
          Enter your name to save scores on the leaderboard.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold text-primary">Farmer Name</label>
            <input
              className="mt-1 w-full rounded-lg border-2 border-secondary/20 bg-surface px-4 py-3 outline-none focus:border-tertiary-container"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Farmer Joe"
              maxLength={50}
              autoFocus
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-primary">Farm Name (optional)</label>
            <input
              className="mt-1 w-full rounded-lg border-2 border-secondary/20 bg-surface px-4 py-3 outline-none focus:border-tertiary-container"
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              placeholder="Clover Patch"
              maxLength={80}
            />
          </div>
          {error && <p className="text-sm text-error">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-primary py-4 font-display text-lg font-semibold text-on-primary shadow-[0_6px_0_0_#0a2109] transition-all active:translate-y-1 disabled:opacity-60"
          >
            {submitting ? "Saving..." : "Start Farming"}
          </button>
        </form>
      </div>
    </div>
  );
}

import { COMBO_TIERS } from "../hooks/useWhackGame";

interface MultiplierMeterProps {
  streak: number;
  multiplier: number;
  nextMultiplier: number;
  comboLabel: string | null;
}

export function MultiplierMeter({
  streak,
  multiplier,
  nextMultiplier,
  comboLabel,
}: MultiplierMeterProps) {
  const maxTier = COMBO_TIERS[COMBO_TIERS.length - 1].minStreak;
  const fillPercent = Math.min(100, (streak / maxTier) * 100);

  return (
    <div className="wood-plank flex min-w-[140px] flex-col rounded-xl border-2 border-on-surface/10 p-4 shadow-[4px_4px_0_0_#432818]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-primary">Multiplier</span>
        <span
          className={`font-display text-2xl leading-none transition-transform ${
            multiplier > 1 ? "scale-110 text-secondary" : "text-primary"
          }`}
        >
          ×{multiplier}
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full border border-secondary/20 bg-surface-container-highest">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${fillPercent}%` }}
        />
      </div>

      <p className="mt-2 min-h-[1.25rem] text-center text-xs font-semibold text-on-surface-variant">
        {comboLabel ? (
          <span className="text-secondary">{comboLabel}!</span>
        ) : streak > 0 ? (
          <>Streak {streak} — ×{nextMultiplier} next</>
        ) : (
          <>Build a streak for ×2</>
        )}
      </p>
    </div>
  );
}

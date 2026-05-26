import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { GameHeader } from "../components/GameHeader";
import { MultiplierMeter } from "../components/MultiplierMeter";
import { ScorePopup } from "../components/ScorePopup";
import { usePlayer } from "../context/PlayerContext";
import { useWhackGame } from "../hooks/useWhackGame";

export function GameplayScreen() {
  const navigate = useNavigate();
  const { player } = usePlayer();
  const malletRef = useRef<HTMLImageElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastRank, setLastRank] = useState<number | null>(null);

  const onRoundEnd = useCallback(
    async (finalScore: number, pests: number) => {
      if (!player || submitting) return;
      setSubmitting(true);
      try {
        const result = await api.submitScore(player.id, finalScore, pests);
        setLastRank(result.rank);
        setTimeout(() => navigate("/leaderboard", { state: { score: finalScore, rank: result.rank } }), 1500);
      } catch {
        navigate("/leaderboard", { state: { score: finalScore } });
      }
    },
    [player, navigate, submitting]
  );

  const game = useWhackGame(onRoundEnd);

  useEffect(() => {
    if (!player) navigate("/");
  }, [player, navigate]);

  useEffect(() => {
    const move = (e: MouseEvent | TouchEvent) => {
      const el = malletRef.current;
      if (!el) return;
      const point = "touches" in e ? e.touches[0] : e;
      el.style.left = `${point.clientX}px`;
      el.style.top = `${point.clientY}px`;
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
    };
  }, []);

  if (!player) return null;

  return (
    <div className="overflow-hidden bg-background pb-8 selection:bg-secondary-container selection:text-on-secondary-container">
      <img
        ref={malletRef}
        alt="Wooden Mallet"
        src="/assets/mallet.png"
        className={`mallet-cursor ${game.malletHit ? "mallet-hit" : ""}`}
      />
      <GameHeader />
      <ScorePopup hit={game.lastHit} />

      <main className="relative flex min-h-screen flex-col items-center justify-center overflow-visible pt-24 pb-8">
        <div className="z-10 mb-6 flex w-full max-w-4xl flex-wrap items-end justify-between gap-6 px-4 md:px-12">
          <div className="flex min-w-[140px] flex-col items-center rounded-xl border-4 border-on-secondary-container bg-secondary-container p-4 shadow-[0_6px_0_0_#745200]">
            <span className="text-sm font-semibold uppercase tracking-widest text-on-secondary-container/70">
              Score
            </span>
            <span className="font-display text-4xl text-on-secondary-container">
              {game.score.toString().padStart(4, "0")}
            </span>
          </div>
          <div className="flex min-w-[140px] flex-col items-center rounded-xl border-4 border-on-tertiary-fixed bg-tertiary-container p-4 shadow-[0_6px_0_0_#001e30]">
            <span className="text-sm font-semibold uppercase tracking-widest text-on-tertiary-container/80">
              Time Left
            </span>
            <span className="font-display text-4xl text-on-tertiary-container">{game.formatTime()}</span>
          </div>
          <MultiplierMeter
            streak={game.streak}
            multiplier={game.multiplier}
            nextMultiplier={game.nextMultiplier}
            comboLabel={game.comboLabel}
          />
        </div>

        <div className="game-canvas relative h-[340px] w-[340px] overflow-visible rounded-3xl border-[12px] border-[#432818]/20 p-6 shadow-2xl ring-4 ring-primary md:h-[600px] md:w-[600px]">
          <div className="grid h-full grid-cols-3 gap-4 overflow-visible md:gap-8">
            {Array.from({ length: game.holeCount }, (_, i) => {
              const pest =
                game.activePest?.holeIndex === i ? game.activePest : null;
              return (
                <button
                  key={i}
                  type="button"
                  className="hole-slot"
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    game.whackHole(i);
                  }}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    game.whackHole(i);
                  }}
                >
                  <div className="hole-stack">
                    <div className="hole-mouth" aria-hidden />
                    {pest && (
                      <div className="pest-layer">
                        <img
                          alt={pest.type === "mole" ? "Mole" : "Grasshopper"}
                          src={pest.type === "mole" ? "/assets/mole.png" : "/assets/grasshopper.png"}
                          className="pest-pop-up"
                        />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {!game.running && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="rounded-xl border-4 border-secondary-container bg-surface p-8 text-center">
              <h2 className="font-display text-3xl font-bold text-primary">Round Over!</h2>
              <p className="mt-2 text-xl text-on-surface-variant">
                Score: <strong>{game.score}</strong> · Pests: <strong>{game.pestsWhacked}</strong>
              </p>
              {lastRank && <p className="mt-1 text-secondary">Rank #{lastRank}</p>}
              <p className="mt-4 text-on-surface-variant">
                {submitting ? "Saving score..." : "Heading to leaderboard..."}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

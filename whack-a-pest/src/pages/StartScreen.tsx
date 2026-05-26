import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { InstructionsModal } from "../components/InstructionsModal";
import { SettingsButton } from "../components/SettingsButton";
import { usePlayer } from "../context/PlayerContext";

export function StartScreen() {
  const navigate = useNavigate();
  const { player } = usePlayer();
  const [showInstructions, setShowInstructions] = useState(false);

  const startGame = () => {
    if (!player) return;
    navigate("/play");
  };

  return (
    <>
      <header className="z-50 flex h-20 w-full items-center justify-between border-b-2 border-secondary/10 bg-surface px-4 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:px-12">
        <div className="font-display text-3xl font-bold text-primary md:text-4xl">Whack-a-Pest</div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowInstructions(true)}
            className="rounded-full bg-surface-container p-2 transition-transform hover:opacity-80 active:translate-y-0.5"
            title="help"
          >
            <span className="material-symbols-outlined">help</span>
          </button>
          <SettingsButton className="bg-surface-container" />
        </div>
      </header>

      <main
        className="relative flex min-h-[calc(100vh-5rem)] flex-grow flex-col items-center justify-center overflow-hidden pb-24"
        style={{
          background: "linear-gradient(to bottom, #87CEEB 0%, #a1d494 60%, #154212 100%)",
        }}
      >
        <div className="z-20 flex w-full max-w-2xl flex-col items-center gap-10 px-4">
          <div className="space-y-3 text-center drop-shadow-xl">
            <div className="inline-block rounded-[2rem] border-4 border-white/40 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
              <span
                className="material-symbols-outlined text-[80px] text-secondary-container"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                gavel
              </span>
            </div>
            <h1 className="rounded-xl border-b-4 border-secondary/20 bg-surface-container-high/80 px-8 py-4 font-display text-4xl font-bold text-on-background backdrop-blur-sm md:text-6xl">
              Whack-a-Pest
            </h1>
            <p className="inline-block rounded-full border-2 border-primary/10 bg-white/40 px-4 py-1 font-display text-xl text-primary backdrop-blur-sm">
              The Great Farm Defense!
            </p>
          </div>

          <div className="flex w-full max-w-xs flex-col gap-6">
            <button
              type="button"
              onClick={startGame}
              disabled={!player}
              className="wooden-plank flex w-full items-center justify-center gap-4 rounded-xl py-6 font-display text-xl text-white disabled:opacity-50"
            >
              <span
                className="material-symbols-outlined text-secondary-container"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                play_arrow
              </span>
              Start Game
            </button>
            <button
              type="button"
              onClick={() => setShowInstructions(true)}
              className="flex items-center justify-center gap-3 rounded-xl border-2 border-secondary/20 bg-surface-container-high py-4 font-display text-lg text-secondary shadow-[0_4px_0_0_#43281822] transition-all hover:bg-surface-container-highest active:translate-y-1"
            >
              <span className="material-symbols-outlined">description</span>
              Instructions
            </button>
          </div>

          <div className="mt-4 grid w-full grid-cols-2 gap-6">
            <div
              className="floating-pest flex flex-col items-center gap-2 rounded-2xl border-2 border-secondary/10 bg-surface-container/90 p-4 backdrop-blur-sm"
              style={{ animationDelay: "-1s" }}
            >
              <img alt="Mole" className="h-24 w-24 object-contain" src="/assets/mole.png" />
              <span className="rounded-full bg-secondary-container px-3 py-1 text-sm font-semibold text-on-secondary-container">
                THE MOLE
              </span>
            </div>
            <div className="floating-pest flex flex-col items-center gap-2 rounded-2xl border-2 border-secondary/10 bg-surface-container/90 p-4 backdrop-blur-sm">
              <img alt="Grasshopper" className="h-24 w-24 object-contain" src="/assets/grasshopper.png" />
              <span className="rounded-full bg-primary-container px-3 py-1 text-sm font-semibold text-on-primary-container">
                GRASSHOPPER
              </span>
            </div>
          </div>
        </div>
      </main>

      <InstructionsModal open={showInstructions} onClose={() => setShowInstructions(false)} />
    </>
  );
}

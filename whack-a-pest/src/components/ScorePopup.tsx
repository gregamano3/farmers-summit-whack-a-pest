import { useEffect, useState } from "react";
import type { LastHit } from "../hooks/useWhackGame";

interface ScorePopupProps {
  hit: LastHit | null;
}

export function ScorePopup({ hit }: ScorePopupProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hit) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 700);
    return () => clearTimeout(t);
  }, [hit]);

  if (!hit || !visible) return null;

  return (
    <div
      key={hit.key}
      className="pointer-events-none fixed left-1/2 top-[42%] z-[90] -translate-x-1/2 text-center"
    >
      <div className="score-popup">
      <p className="font-display text-4xl font-bold text-secondary-container drop-shadow-[0_3px_0_#745200] md:text-5xl">
        +{hit.points}
      </p>
      {hit.multiplier > 1 && (
        <p className="mt-1 text-lg font-bold uppercase tracking-widest text-secondary-fixed">
          ×{hit.multiplier} combo
        </p>
      )}
      </div>
    </div>
  );
}

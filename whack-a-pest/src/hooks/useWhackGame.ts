import { useCallback, useEffect, useRef, useState } from "react";

export type PestType = "mole" | "grasshopper";

export interface ActivePest {
  holeIndex: number;
  type: PestType;
  visibleUntil: number;
}

const HOLE_COUNT = 9;
const ROUND_SECONDS = 45;
const MOLE_POINTS = 10;
const GRASSHOPPER_POINTS = 15;
const SPAWN_INTERVAL_MS = 900;
const MIN_VISIBLE_MS = 700;
const MAX_VISIBLE_MS = 2200;

export const COMBO_TIERS = [
  { minStreak: 10, multiplier: 4, label: "Harvest Frenzy" },
  { minStreak: 6, multiplier: 3, label: "Pest Rush" },
  { minStreak: 3, multiplier: 2, label: "On a Roll" },
] as const;

export function getMultiplierForStreak(streak: number): number {
  for (const tier of COMBO_TIERS) {
    if (streak >= tier.minStreak) return tier.multiplier;
  }
  return 1;
}

export function getComboLabel(streak: number): string | null {
  for (const tier of COMBO_TIERS) {
    if (streak >= tier.minStreak) return tier.label;
  }
  return null;
}

export interface LastHit {
  points: number;
  multiplier: number;
  type: PestType;
  key: number;
}

export function useWhackGame(onRoundEnd: (score: number, pestsWhacked: number) => void) {
  const [score, setScore] = useState(0);
  const [pestsWhacked, setPestsWhacked] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [combo, setCombo] = useState(0);
  const [activePest, setActivePest] = useState<ActivePest | null>(null);
  const [running, setRunning] = useState(true);
  const [malletHit, setMalletHit] = useState(false);
  const [lastHit, setLastHit] = useState<LastHit | null>(null);

  const activeRef = useRef<ActivePest | null>(null);
  const endedRef = useRef(false);
  const scoreRef = useRef(0);
  const pestsRef = useRef(0);

  scoreRef.current = score;
  pestsRef.current = pestsWhacked;

  const streak = combo;
  const multiplier = getMultiplierForStreak(streak);
  const comboLabel = getComboLabel(streak);
  const nextMultiplier = getMultiplierForStreak(streak + 1);

  const spawnPest = useCallback(() => {
    if (endedRef.current) return;

    const occupied = activeRef.current?.holeIndex;
    let holeIndex = Math.floor(Math.random() * HOLE_COUNT);
    let attempts = 0;
    while (holeIndex === occupied && attempts < 20) {
      holeIndex = Math.floor(Math.random() * HOLE_COUNT);
      attempts++;
    }

    const type: PestType = Math.random() > 0.45 ? "mole" : "grasshopper";
    const visibleMs =
      MIN_VISIBLE_MS + Math.random() * (MAX_VISIBLE_MS - MIN_VISIBLE_MS);
    const pest: ActivePest = {
      holeIndex,
      type,
      visibleUntil: Date.now() + visibleMs,
    };
    activeRef.current = pest;
    setActivePest(pest);
  }, []);

  useEffect(() => {
    if (!running) return;
    spawnPest();
    const spawnTimer = setInterval(spawnPest, SPAWN_INTERVAL_MS);
    return () => clearInterval(spawnTimer);
  }, [running, spawnPest]);

  useEffect(() => {
    if (!activePest) return;
    const delay = activePest.visibleUntil - Date.now();
    if (delay <= 0) {
      activeRef.current = null;
      setActivePest(null);
      setCombo(0);
      return;
    }
    const t = setTimeout(() => {
      if (activeRef.current?.holeIndex === activePest.holeIndex) {
        activeRef.current = null;
        setActivePest(null);
        setCombo(0);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [activePest]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          if (!endedRef.current) {
            endedRef.current = true;
            setRunning(false);
            onRoundEnd(scoreRef.current, pestsRef.current);
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, onRoundEnd]);

  const whackHole = useCallback(
    (holeIndex: number) => {
      setMalletHit(true);
      setTimeout(() => setMalletHit(false), 100);

      const current = activeRef.current;
      if (!current || current.holeIndex !== holeIndex) {
        setCombo(0);
        return;
      }

      const base = current.type === "grasshopper" ? GRASSHOPPER_POINTS : MOLE_POINTS;
      const hitStreak = combo + 1;
      const mult = getMultiplierForStreak(hitStreak);
      const gained = base * mult;

      setScore((s) => s + gained);
      setPestsWhacked((p) => p + 1);
      setCombo(hitStreak);
      setLastHit({
        points: gained,
        multiplier: mult,
        type: current.type,
        key: Date.now(),
      });
      activeRef.current = null;
      setActivePest(null);
    },
    [combo]
  );

  const formatTime = () => {
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return {
    score,
    pestsWhacked,
    secondsLeft,
    formatTime,
    combo,
    streak,
    multiplier,
    nextMultiplier,
    comboLabel,
    lastHit,
    activePest,
    running,
    malletHit,
    whackHole,
    holeCount: HOLE_COUNT,
  };
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../api/client";
import type { Player } from "../api/types";

const STORAGE_KEY = "whack-a-pest-player";

interface StoredPlayer {
  id: string;
  displayName: string;
  farmName: string | null;
}

interface PlayerContextValue {
  player: Player | null;
  loading: boolean;
  needsSetup: boolean;
  register: (displayName: string, farmName?: string) => Promise<void>;
  refresh: () => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

function loadStored(): StoredPlayer | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredPlayer;
  } catch {
    return null;
  }
}

function saveStored(player: StoredPlayer) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [player, setPlayer] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    const stored = loadStored();
    setPlayer(stored);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const register = useCallback(async (displayName: string, farmName?: string) => {
    const created = await api.createPlayer(displayName, farmName);
    const stored: StoredPlayer = {
      id: created.id,
      displayName: created.displayName,
      farmName: created.farmName,
    };
    saveStored(stored);
    setPlayer(stored);
  }, []);

  const value = useMemo(
    () => ({
      player,
      loading,
      needsSetup: !loading && !player,
      register,
      refresh,
    }),
    [player, loading, register, refresh]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}

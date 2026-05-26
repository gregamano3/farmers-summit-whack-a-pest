import { useState } from "react";
import { SettingsModal } from "./SettingsModal";

interface SettingsButtonProps {
  className?: string;
  onLeaderboardReset?: () => void;
}

export function SettingsButton({ className = "", onLeaderboardReset }: SettingsButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`rounded-full p-2 transition-transform hover:opacity-80 active:translate-y-0.5 ${className}`}
        title="settings"
        aria-label="Open settings"
      >
        <span className="material-symbols-outlined">settings</span>
      </button>
      <SettingsModal
        open={open}
        onClose={() => setOpen(false)}
        onLeaderboardReset={onLeaderboardReset}
      />
    </>
  );
}

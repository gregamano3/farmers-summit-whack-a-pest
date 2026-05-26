interface InstructionsModalProps {
  open: boolean;
  onClose: () => void;
}

export function InstructionsModal({ open, onClose }: InstructionsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-tertiary/20 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border-2 border-secondary/20 bg-surface-container p-8 shadow-[0_8px_0_0_rgba(67,40,24,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-2xl font-bold text-primary">How to Play</h2>
        <ul className="mt-4 space-y-3 text-on-surface-variant">
          <li className="flex gap-2">
            <span className="material-symbols-outlined text-secondary">gavel</span>
            <span>
              Click or tap pests when they pop out of the holes. Moles are worth{" "}
              <strong className="text-primary">10</strong> points, grasshoppers{" "}
              <strong className="text-primary">15</strong>.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="material-symbols-outlined text-secondary">timer</span>
            <span>You have <strong className="text-primary">45 seconds</strong> per round.</span>
          </li>
          <li className="flex gap-2">
            <span className="material-symbols-outlined text-secondary">bolt</span>
            <span>
              Chain hits without missing to raise your multiplier: ×2 at 3 in a row, ×3 at 6,
              ×4 at 10. Whiff an empty hole and the streak resets.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="material-symbols-outlined text-secondary">block</span>
            <span>Whacking an empty hole breaks your combo.</span>
          </li>
        </ul>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-secondary-container py-3 font-semibold text-on-secondary-container shadow-[0_4px_0_0_#7c5800] active:translate-y-1"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}

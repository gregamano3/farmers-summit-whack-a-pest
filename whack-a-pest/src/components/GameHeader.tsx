import { SettingsButton } from "./SettingsButton";

export function GameHeader() {
  return (
    <header className="fixed top-0 left-0 z-50 flex h-20 w-full items-center justify-between border-b-2 border-secondary/10 bg-surface px-4 shadow-[0_4px_0_0_rgba(67,40,24,0.1)] md:px-12">
      <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">Whack-a-Pest</h1>
      <div className="flex items-center gap-2 text-primary">
        <SettingsButton />
      </div>
    </header>
  );
}

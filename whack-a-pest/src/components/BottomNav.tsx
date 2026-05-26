import { NavLink } from "react-router-dom";

const tabs: { to: string; icon: string; label: string; end?: boolean }[] = [
  { to: "/", icon: "sports_esports", label: "Play", end: true },
  { to: "/leaderboard", icon: "leaderboard", label: "Leaderboard" },
  { to: "/farm", icon: "agriculture", label: "Farm" },
  { to: "/shop", icon: "shopping_basket", label: "Shop" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex h-24 w-full items-center justify-around rounded-t-xl border-t-2 border-secondary/10 bg-surface-container px-4 pb-safe shadow-[0_-4px_0_0_rgba(67,40,24,0.1)]">
      {tabs.map(({ to, icon, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center rounded-xl px-4 py-2 transition-all active:translate-y-1 ${
              isActive
                ? "bg-secondary-container text-on-secondary-container shadow-[0_4px_0_0_#7c5800]"
                : "text-on-surface-variant hover:bg-surface-container-high"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {icon}
              </span>
              <span className={`text-sm font-semibold tracking-wide ${isActive ? "font-bold" : ""}`}>
                {label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

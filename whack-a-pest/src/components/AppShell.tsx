import { Outlet } from "react-router-dom";
import { BottomNav } from "./BottomNav";

interface AppShellProps {
  hideNav?: boolean;
}

export function AppShell({ hideNav }: AppShellProps) {
  return (
    <div className="min-h-screen">
      <Outlet />
      {!hideNav && <BottomNav />}
    </div>
  );
}

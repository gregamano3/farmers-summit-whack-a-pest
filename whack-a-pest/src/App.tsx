import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { PlayerSetupModal } from "./components/PlayerSetupModal";
import { PlayerProvider } from "./context/PlayerContext";
import { FarmDashboard } from "./pages/FarmDashboard";
import { GameplayScreen } from "./pages/GameplayScreen";
import { LeaderboardScreen } from "./pages/LeaderboardScreen";
import { ShopPlaceholder } from "./pages/ShopPlaceholder";
import { StartScreen } from "./pages/StartScreen";

export default function App() {
  return (
    <PlayerProvider>
      <BrowserRouter>
        <PlayerSetupModal />
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<StartScreen />} />
            <Route path="leaderboard" element={<LeaderboardScreen />} />
            <Route path="farm" element={<FarmDashboard />} />
            <Route path="shop" element={<ShopPlaceholder />} />
          </Route>
          <Route path="play" element={<GameplayScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PlayerProvider>
  );
}

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import type { UserManagerSettings } from "oidc-client-ts";
import "./css/reset.css";
import "./css/index.css";
import "./css/App.css";

const rootElement = document.getElementById("root");

// Import pages
//TODO: Aanvullen van import screens
import Homepage from "./pages/Homepage.tsx";
import Contact from "./pages/Contact.tsx";
import LoginAs from "./pages/LoginAsPage.tsx";
import Login from "./pages/LoginPage.tsx";
import CreateAccount from "./pages/CreateAccountPage.tsx";
import GameLobby from "./pages/GameLobbyPage.tsx";
import JoinGameCodePage from "./pages/JoinGameCodePage.tsx";
import CreateGamePage from "./pages/CreateGamePage.tsx";
import ManualPage from "./pages/ManualPage.tsx";
import InvestorProfile from "./pages/StudentGamePages/InvestorProfilePage.tsx";
import PhaseNavigator from "./Routes/GamePhaseNavigator.tsx";
import Docent_InvestorsProfile from "./pages/Docent/Docent_InvestorsProfile.tsx";
import PersonaPage from "./pages/StudentGamePages/PersonaPage.tsx";
import StudentPhasePage from "./pages/StudentGamePages/StudentPhasePage.tsx";
import CalculationSheet3 from "./pages/CalculationSheet3.tsx";
import GameFase3 from "./pages/Gamefase3.tsx";
import CalculationSheet2 from "./pages/CalculationSheet2.tsx";
import GameFase2 from "./pages/Gamefase2.tsx";


import { PlayerProvider } from "./contexts/PlayerContext.tsx";
import { AuthProvider } from "react-oidc-context";
import AppProviders from "./contexts/AppProvider.tsx";
import { LobbyProvider } from "./contexts/LobbyContext.tsx";
import { Phase3Provider } from "./contexts/Phase3Context.tsx";
import { CalculationSheetProvider } from "./contexts/CalculationSheetContext";
import { CalculationSheet2Provider } from "./contexts/CalculationSheet2Context.tsx";
import { Phase2Provider } from "./contexts/Phase2Context.tsx";

const settings: UserManagerSettings = {
  authority: "https://localhost:5001",
  client_id: "webapp-client",
  client_secret: "webapp-secret",
  redirect_uri: "http://localhost:5173/",
  response_type: "code",
  loadUserInfo: true,
  scope: "openid profile roles LiveYourLife.Api.All LiveYourLife.Api.Read",
  monitorSession: true,
};

const onSigninCallback = (): void => {
  window.history.replaceState({}, document.title, window.location.pathname);
};

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <AuthProvider {...settings} onSigninCallback={onSigninCallback}>
        <LobbyProvider>
          <AppProviders>
            <PlayerProvider>
              <Phase3Provider>
                <CalculationSheetProvider>
                  <CalculationSheet2Provider>
                    <Phase2Provider>
                      <Router>
                        <PhaseNavigator />
                          <Routes>
                            <Route path="/" element={<Homepage />} />
                            <Route path="/Contact" element={<Contact />} />
                            <Route path="/LoginAsPage" element={<LoginAs />} />
                            <Route path="/LoginPage" element={<Login />} />
                            <Route path="/CreateAccountPage"element={<CreateAccount />}/>
                            <Route path="/JoinGameCode" element={<JoinGameCodePage />} />
                            <Route path="/CreateGamePage" element={<CreateGamePage />} />
                            <Route path="/GameLobbyPage" element={<GameLobby />} />
                            <Route path="/InvestorProfilePage"element={<InvestorProfile />}/>
                            <Route path="/DocentInvestorProfile/:lobbyId" element={<Docent_InvestorsProfile />}/>
                            <Route path="/PersonaPage" element={<PersonaPage />} />
                            <Route path="/StudentPhasePage"element={<StudentPhasePage />}/>
                            <Route path="/Manual" element={<ManualPage />} />
                            <Route path="/CalculationSheet3" element={<CalculationSheet3 />} />
                            <Route path="/GameFase3" element={<GameFase3 />} />
                            <Route path="/CalculationSheet2" element={<CalculationSheet2/>}/>
                            <Route path="/GameFase2" element={<GameFase2/>}/>
                          </Routes>
                      </Router>
                    </Phase2Provider>
                  </CalculationSheet2Provider>
                </CalculationSheetProvider>
              </Phase3Provider>
            </PlayerProvider>
          </AppProviders>
        </LobbyProvider>
      </AuthProvider>
    </StrictMode>
  );
} else {
  console.error("Root element not found");
}

//import React from 'react'
import '../css/Homepage.css'

// Components
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Box from '../components/Box'


// Assets
import heroImage from '../assets/hero-image.png'
import gameIcon from '../assets/game-console.svg'
import bookIcon from '../assets/book-icon.svg'
import impactIcon from '../assets/impact-icon.svg'
import friendsIcon from '../assets/friends-icon.svg'
import skillsIcon from '../assets/skills-icon.svg'
import salary from '../assets/Icon-salary.png'

import { useAuth } from 'react-oidc-context'
import { useUserRoles } from '../useUserRoles'

import { Link, useNavigate } from "react-router-dom";
import { createLobby } from '../services/lobbyService'

import { useGame } from '../contexts/GameContext'
import { useLobby } from '../contexts/LobbyContext'
import CalculationSheetBox from '../components/CalculationSheetBox'

const standardLobbyRequest = {
  HostId: "389681eb-db7d-41b9-b120-03aec795a4c2",
  AgeGroup: 18,
  SchoolName: "Standard School",
  SchoolCountry: "USA",
  StartTime: new Date().toISOString(),
  EndTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
};


const Homepage = () => {
  const { setLobbyId } = useLobby();

  const { setPhase } = useGame();
  const auth = useAuth();
  const { isDocent, isAdmin, loading, givenName } = useUserRoles();

   const navigate = useNavigate();
  
   async function handlePlayGame() {
  try {
    const token = auth.user?.access_token;
    if (!token) throw new Error("Not authenticated");
    const lobby = await createLobby(standardLobbyRequest, token);

    const lobbyId = lobby.lobbyId;
    const gameCode = lobby.code;

    console.log("Lobby created:", lobbyId);
    setPhase("Lobby");
    
    setLobbyId(lobby.lobbyId);
    // Navigate directly to GameLobbyPage
    navigate(`/GameLobbyPage?id=${lobbyId}&code=${gameCode}`);
  } catch (err) {
    console.error("Lobby creation failed", err);
  }
}

  
return (
    <>
      <Navigation/>       
        <div className='hero-container'>
          <div className='hero-left'>
                        <div className="hi-message">
              {!loading && auth.isAuthenticated && givenName && (
                <p>Welcome, {givenName}! 👋</p>
              )}
            </div>

            <div className='hero-text'>
              <h1>Make Smart Money Choices, Live Your Life!</h1>
              <p>Step into real-life financial scenarios and learn to manage your money through interactive gameplay. Make decisions, see the consequences, and discover how to build a financially healthy future.</p>
            </div>

            <div className='hero-button'>
              <Link to={'/joingamecode'} > 
                <Button img={gameIcon} text="Play Game Now"/>
              </Link>

              {!loading && (isDocent || isAdmin) && (
                <Button
                  text="Create a Game!"
                  onClick={handlePlayGame}
                  backgroundColor="#E4E6EB"
                />
              )}

              {!loading && isAdmin && (
                <Link to="/CreateAccountPage">
                  <Button text="Create Account" backgroundColor="#E4E6EB" />
                </Link>
              )}

            </div>
          </div>
          <div className='hero-right'>
            <img src={heroImage} alt="" />
          </div>
        </div>

        <div className='stats-container'>
          <div>
            <h2>3,000+</h2>
            <p>Active Students</p>
          </div>
          <div>
            <h2>100%</h2>
            <p>Joy Rate</p>
          </div>
          <div>
            <h2>10+</h2>
            <p>Universities</p>
          </div>        
        </div>

        <div className='how-game-works-container'>
          <div className='how-text'>
            <h1>How the Game Works</h1>
            <p>Live Your Life puts you in control. Face real financial challenges, make decisions, and learn from the outcomes in a safe, fun environment.</p>
          </div>
          <div className='box-container'>

                <Box img={bookIcon} color="#00D5BE" title="Real-Life Scenarios" text="Experience authentic financial situations and learn by doing." />
              <Box img={impactIcon} color="#C27BFF" title="See Your Impact" text="Watch how your financial decisions affect your life in the game." />
                <Box img={friendsIcon} color="#FB64B6" title="Play With Friends" text="Join multiplayer sessions and compete with classmates." />
              <Box img={skillsIcon} color="#06DF73" title="Build Skills" text="Learn budgeting, saving, and smart spending through gameplay." />        
          
          </div>
        </div>

        <div className='call-to-action-container'>
          <div className='cta-content'>
            <div className='cta-text'>
              <h1>Ready to Start Your Journey?</h1>
              <p>Join a game session now or create your account to track your progress and compete with friends. Learning about money has never been this fun!</p>
            </div>
            <Button text="Join a Game Session" textColor='#FFFFFF' backgroundColor='#101828'></Button>
          </div>
        </div>
      <Footer/>
    </>
  )
}
export default Homepage

import { useEffect, useState } from 'react'
import '../css/components-css/Navigation.css'
import { Link } from 'react-router-dom'


// Components
import Button from './Button'

// Assets
import lifeYourLifeLogo from '../assets/logo-lifeyourlife.png'
import { useAuth } from 'react-oidc-context'

interface NavigationAction {
  label: string;
  onClick: () => void;
  backgroundColor?: string;
  textColor?: string;
}

interface NavigationProps {
  hostMode?: boolean;
  hostActions?: NavigationAction[];
}

const Navigation = ({ hostMode = false, hostActions = [] }: NavigationProps) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const { isAuthenticated, signinRedirect, signoutRedirect, user } = useAuth();
  // Log userId and roles when available
  useEffect(() => {
    if (user?.profile?.sub) {
      console.log("User ID:", user.profile.sub);
    }
  }, [user]);

  return (
    <>
      <div className={`navbar ${hostMode ? 'navbar--host' : ''}`}>
        <div className='navbar-section'>
          <div className='navbar-logo'>
            <img src={lifeYourLifeLogo} alt="Life Your Life Logo" />
          </div>

          {hostMode ? (
            <div className='navbar-host-actions'>
              {hostActions.map((action) => (
                <Button
                  key={action.label}
                  text={action.label}
                  onClick={action.onClick}
                  backgroundColor={action.backgroundColor}
                  textColor={action.textColor}
                />
              ))}
            </div>
          ) : (
            <>
              <div className='navbar-links'>
                <Link to={'/'} className='nav-active'>Home</Link>
                <Link to={'/Manual'}>Manual</Link>
                <Link to={'/joingamecode'} >Join Game</Link>
                <Link to={'/Contact'}>Contact</Link>
              </div>

              <div className='navbar-buttons'>
                <Button
                  backgroundColor="#FFFFFF"
                  text={isAuthenticated ? `Logout` : "Login"}
                  onClick={() => (isAuthenticated ? signoutRedirect() : signinRedirect())}
                />
                <Link to="/CreateAccountPage" onClick={() => setMenuOpen(false)}>
                  <Button text="Get Started" />
                </Link>

              </div>

              <div
                className={`hamburger ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <span></span>
                <span></span>
                <span></span>
              </div>
            </>
          )}
        </div>
      </div>

      {!hostMode && (
        <div className={`mobile-menu-overlay ${menuOpen ? 'show' : ''}`}>
          <div className="close-overlay" onClick={() => setMenuOpen(false)}>
            &times;
          </div>

          <div className="mobile-menu-items">
            <Link to={"/"} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to={"/Manual"} onClick={() => setMenuOpen(false)}>Manual</Link>
            <Link to={"/joingamecode"} onClick={() => setMenuOpen(false)}>Join Game</Link>
            <Link to={"/Contact"} onClick={() => setMenuOpen(false)}>Contact</Link>

            <div className="mobile-menu-divider" />

            <Button
              text={isAuthenticated ? "Logout" : "Sign In"}
              onClick={() => { setMenuOpen(false); isAuthenticated ? signoutRedirect() : signinRedirect(); }}
              backgroundColor="#FFFFFF"
            />
            <Link to="/CreateAccountPage" onClick={() => setMenuOpen(false)}>
              <Button text="Get Started" variant="full" backgroundColor="#101828" textColor="#FFFFFF" />
            </Link>
          </div>
        </div>
      )}
    </>
  )
}

export default Navigation

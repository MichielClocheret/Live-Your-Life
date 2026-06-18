import '../css/LoginPage.css';
import { useLocation } from 'react-router-dom';


import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import LoginBox from '../components/LoginButtons/LoginBox'

import heroImage from '../assets/hero-image.png'

const Login = () => {  
  const location = useLocation();
  const role = location.state?.role || "Docent"; 

  return (
    <>
      <Navigation/>
      <div className='login-as-container'>
         <div className='hero-Left'>
            <img src={heroImage} alt="" />
          </div>

          <div className='loginboxcontainer'>
            <LoginBox text={`Login as ${role}`} />
          </div>    
      </div>
    <Footer/>
    </>
  )
}

export default Login
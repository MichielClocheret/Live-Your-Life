import '../css/LoginAsPage.css'

import Navigation from '../components/Navigation'
import CreateAccountBox from '../components/CreateAccountBox'

import Footer from '../components/Footer'
import heroImage from '../assets/hero-image.png'


const LoginAs = () => {
  return (
    <>
      <Navigation/>
      <div className='login-as-container'>
         <div className='hero-Left'>
            <img src={heroImage} alt="" />
          </div>

          <div className='loginboxcontainer'>
            <CreateAccountBox></CreateAccountBox>
          </div>    
      </div>
    <Footer/>
    </>
  )
}

export default LoginAs

import '../css/LoginAsPage.css'

// Components
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import LoginButton from '../components/LoginButtons/LoginButton';

// Assets
import heroImage from '../assets/hero-image.png'

const LoginAsPage = () => {
  return (
    <>
      <Navigation/>
      <div className='login-container'>
         <div className='hero-image'>
            <img src={heroImage} alt="" />
          </div>
          
          <div className="admin-signin-wrapper">
            <LoginButton text={'Sign in as Admin'} />
            <LoginButton text={'Sign in as Docent'}/>
          </div>
      </div>
    <Footer/>
    </>
  )
}

export default LoginAsPage

import '../css/components-css/Footer.css'

// Components
import Circle from './Circle'
import { Link } from 'react-router-dom'

// Assets
import twitterIcon from '../assets/twitter-icon.svg'
import facebookIcon from '../assets/facebook-icon.svg'

const Footer = () => {
  return (
    <>
      <div className='footer'>
        <div className='footer-container'>
         <div className='footer-slogan'>
            <h3>LIVE YOUR LIFE</h3>
            <p>Make Smart Money Choices, Live Your Life!</p>
         </div>
         <div className='support'>
            <h3>Support</h3>
            <p><Link to="/Contact">Contact</Link></p>
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
         </div>
         <div className='contact'>
            <h3>Contact</h3>
            <div className='circle-container'>
              <Circle color="#00C8B2" icon={twitterIcon}></Circle>
              <Circle color="#FB64B6" icon={facebookIcon}></Circle>
            </div>
         </div>
        </div>
        <div className='footer-credits'>
          <p>© 2025 Live Your life - HoGent. All rights reserved.</p>
        </div>
      </div>
    </>
  )
}

export default Footer
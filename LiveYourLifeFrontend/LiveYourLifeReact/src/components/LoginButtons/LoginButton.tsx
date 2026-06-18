//import React from 'react'
import { Link } from 'react-router-dom';
import '../../css/components-css/LoginButtons/LoginBox.css'

interface LoginButtonProps {
  text: string;
}


const LoginButton = ({ text }: LoginButtonProps) => {
  return (
    <Link to="/LoginPage" state={{ role: text }}>
      <button id="adminbutton">{text}</button>
  </Link>
  );
};

export default LoginButton;
 
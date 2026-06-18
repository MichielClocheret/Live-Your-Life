//import React from 'react'
import '../css/components-css/CreateAccountBox.css'
import Button from './Button';
import { useAuth } from 'react-oidc-context';



const CreateAccountBox = () => {
  const { signinRedirect } = useAuth();

  return (
    <div className="account-box">
      <div className="account-box-bar">
        <h2>Create Account</h2>
      </div>

      <div className="account-box-form">
        <div className="account-name-row">
          <input required type="text" placeholder="First name" />
          <input required type="text" placeholder="Last name" />
        </div>

        <input required type="email" placeholder="Email address" />
        <input required type="password" placeholder="Password" />
        <input required type="password" placeholder="Confirm password" />

        <Button text="Create Account" variant="full" />

        <p>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); signinRedirect(); }}>Sign in!</a></p>
      </div>
    </div>
  );
};





export default CreateAccountBox
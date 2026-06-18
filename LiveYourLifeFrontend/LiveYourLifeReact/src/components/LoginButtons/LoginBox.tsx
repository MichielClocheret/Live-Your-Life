import '../../css/components-css/LoginButtons/LoginButton.css'
import Button from '../Button.tsx';

interface LoginBoxProps{
  text: string;
}

const LoginBox = ({ text }: LoginBoxProps) => {
  return (
    <div id="loginbox">
      <div className="yellow-bar">
        <h2>{ text }</h2>
      </div>

      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <Button text="Sign In" variant="big"></Button>

      <p>No account yet? <a href="#">Get Started!</a></p>
    </div>
  );
};




export default LoginBox

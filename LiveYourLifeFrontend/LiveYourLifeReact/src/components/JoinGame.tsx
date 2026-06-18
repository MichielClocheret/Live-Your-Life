import { type ReactNode } from 'react'
import Button from './Button';
import gameconsoleImage from "../assets/game-console.svg"
import '../css/components-css/JoinGame.css'


interface JoinGameProps {
    title: string;
    children: ReactNode;
    buttonTekst: string;
    paragraafTekst: string;
    onSubmit: () => void;
}

const JoinGame = ({ title, children, buttonTekst, onSubmit, paragraafTekst }: JoinGameProps) => {
    return (
        <div className='JoinGame-Container'>
            <div className='image-wrapper'>
                <img className='JoinGame-Image' src={gameconsoleImage} alt="GameConsoleImage" />
            </div>

            <div className='JoinGametext-container'>
                <h2 className='JoinGameTitle'>{title}</h2>
                <p className='JoinGameParagraafTekst'>{paragraafTekst}</p>
            </div>
            <div className='JoinGame-content'>
                {children}
            </div>
            <Button text={buttonTekst} variant="big" onClick={onSubmit} />
        </div>
    )
}

export default JoinGame
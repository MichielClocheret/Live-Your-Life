import React from 'react';
import '../css/components-css/GameHeader.css'; // aparte CSS voor gameheader
import Button from './Button';
import lifeYourLifeLogo from '../assets/logo-lifeyourlife.png';

const GameHeader: React.FC = () => {
    return (
        <div className="game-header">
            <div className="game-header-section">
                {/* Logo links */}
                <div className="game-header-logo">
                    <img src={lifeYourLifeLogo} alt="Life Your Life Logo" />
                </div>

                {/* Knop rechts */}
                <div className="game-header-buttons">
                    <Button text="Get Help" />
                </div>
            </div>
        </div>
    );
}

export default GameHeader;

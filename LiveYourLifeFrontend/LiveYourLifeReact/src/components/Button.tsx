//import React from 'react'
import "../css/components-css/Button.css";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  textColor?: string;
  backgroundColor?: string;
  img?: string;
  variant?: "big" | "full";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const Button = ({
  text,
  onClick,
  textColor,
  backgroundColor,
  img,
  variant,
  disabled,
  type = "button",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`button ${variant}`}
      style={{ backgroundColor: backgroundColor, color: textColor }}
      disabled={disabled}
    >
    {img && <img src={img} alt="" aria-hidden="true" />}
      {text}
    </button>
  );
};

export default Button;

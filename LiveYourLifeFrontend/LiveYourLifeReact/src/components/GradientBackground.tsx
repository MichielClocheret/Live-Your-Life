import React from 'react';
import '../css/components-css/GradientBackground.css';

interface GradientBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({ children, className = '' }) => {
  const classes = ['gradientBackground', className].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
};

export default GradientBackground;

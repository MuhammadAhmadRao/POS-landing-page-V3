import React from 'react';
import logoPrimary from '../assets/handoff/brand/manageo-logo-primary.svg';
import logoLight from '../assets/handoff/brand/manageo-logo-light.svg';
import logoMark from '../assets/handoff/brand/manageo-logo-mark.svg';

export default function Logo({
  variant = 'horizontal',
  theme = 'dark',
  size = 'md',
  className = '',
}) {
  const heightMap = {
    sm: variant === 'icon-only' ? 'h-7 w-7' : 'h-7 w-auto',
    md: variant === 'icon-only' ? 'h-8 w-8' : 'h-8 sm:h-9 w-auto',
    lg: variant === 'icon-only' ? 'h-10 w-10' : 'h-10 sm:h-11 w-auto',
  };

  if (variant === 'icon-only') {
    return (
      <img
        src={logoMark}
        alt="ManageO POS"
        className={`object-contain select-none ${heightMap[size] || heightMap.md} ${className}`}
      />
    );
  }

  return (
    <img
      src={theme === 'light' ? logoLight : logoPrimary}
      alt="ManageO POS"
      className={`object-contain select-none ${heightMap[size] || heightMap.md} ${className}`}
    />
  );
}

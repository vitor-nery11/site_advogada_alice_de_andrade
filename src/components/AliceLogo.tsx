import React from 'react';

interface AliceLogoProps {
  variant?: 'horizontal' | 'emblem';
  className?: string;
}

export const AliceLogo: React.FC<AliceLogoProps> = ({
  variant = 'horizontal',
  className = 'h-12 w-auto',
}) => {
  if (variant === 'emblem') {
    return (
      <img
        src="/brand/logo-alice-emblema.svg"
        alt="Emblema Alice de Andrade Advocacia"
        className={className}
        draggable={false}
      />
    );
  }

  return (
    <img
      src="/brand/logo-alice-horizontal.svg"
      alt="Alice de Andrade Advocacia"
      className={className}
      draggable={false}
    />
  );
};

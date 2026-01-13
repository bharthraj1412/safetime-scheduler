'use client';

import React, { useState } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const getButtonStyles = () => {
    const sizes = {
      small: {
        padding: '8px 16px',
        fontSize: '14px',
        borderRadius: '8px',
      },
      medium: {
        padding: '12px 24px',
        fontSize: '16px',
        borderRadius: '10px',
      },
      large: {
        padding: '16px 32px',
        fontSize: '18px',
        borderRadius: '12px',
      },
    };

    const variants = {
      primary: {
        background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
        color: 'white',
        boxShadow: isPressed
          ? 'inset 0 4px 8px rgba(0, 0, 0, 0.2)'
          : '0 4px 14px rgba(59, 130, 246, 0.4)',
        border: 'none',
      },
      secondary: {
        background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
        color: 'white',
        boxShadow: isPressed
          ? 'inset 0 4px 8px rgba(0, 0, 0, 0.2)'
          : '0 4px 14px rgba(52, 211, 153, 0.4)',
        border: 'none',
      },
      accent: {
        background: 'linear-gradient(135deg, #F87171 0%, #EF4444 100%)',
        color: 'white',
        boxShadow: isPressed
          ? 'inset 0 4px 8px rgba(0, 0, 0, 0.2)'
          : '0 4px 14px rgba(248, 113, 113, 0.4)',
        border: 'none',
      },
      outline: {
        background: 'transparent',
        color: 'var(--color-primary)',
        boxShadow: 'none',
        border: '2px solid var(--color-primary)',
      },
    };

    return {
      ...sizes[size],
      ...variants[variant],
      fontFamily: 'var(--font-family)',
      fontWeight: '600',
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      transform: isPressed ? 'scale(0.96)' : 'scale(1)',
      opacity: disabled || loading ? 0.6 : 1,
      position: 'relative' as const,
      overflow: 'hidden' as const,
    };
  };

  const handleMouseDown = () => {
    if (!disabled && !loading) {
      setIsPressed(true);
    }
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  const handleMouseLeave = () => {
    setIsPressed(false);
  };

  return (
    <button
      className={className}
      disabled={disabled || loading}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      style={getButtonStyles()}
      {...props}
    >
      {/* Shimmer effect overlay */}
      {!disabled && !loading && (
        <span
          style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            animation: 'shimmer 3s infinite',
          }}
        />
      )}

      {/* Loading spinner */}
      {loading && (
        <span
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderTop: '2px solid white',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
      )}

      {/* Button content */}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </button>
  );
}

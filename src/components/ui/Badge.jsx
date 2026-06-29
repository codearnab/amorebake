import React from 'react';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const getBadgeStyles = () => {
    switch (variant) {
      case 'veg':
        return {
          backgroundColor: 'rgba(25, 135, 84, 0.15)',
          color: '#198754',
          border: '1px solid rgba(25, 135, 84, 0.3)'
        };
      case 'nonveg':
        return {
          backgroundColor: 'rgba(220, 53, 69, 0.15)',
          color: '#dc3545',
          border: '1px solid rgba(220, 53, 69, 0.3)'
        };
      case 'signature':
        return {
          backgroundColor: 'rgba(212, 175, 55, 0.15)',
          color: '#D4AF37',
          border: '1px solid rgba(212, 175, 55, 0.4)'
        };
      default:
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        };
    }
  };

  return (
    <span
      className={`badge rounded-0 px-2.5 py-1.5 text-uppercase fw-semibold ${className}`}
      style={{
        fontSize: '0.7rem',
        letterSpacing: '0.08em',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        ...getBadgeStyles()
      }}
    >
      {children}
    </span>
  );
};

export default Badge;

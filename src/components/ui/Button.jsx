import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

export const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'gold',
  className = '',
  disabled = false,
  showArrow = false,
  ...props
}) => {
  let btnClass = 'btn ';
  
  if (variant === 'gold') {
    btnClass += 'btn-gold ';
  } else if (variant === 'outline') {
    btnClass += 'btn-gold-outline ';
  } else if (variant === 'text') {
    btnClass += 'text-gold bg-transparent border-0 p-0 d-inline-flex align-items-center gap-2 ';
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${btnClass} ${className}`}
      disabled={disabled}
      aria-label={props['aria-label'] || (typeof children === 'string' ? children : undefined)}
      {...props}
    >
      <span>{children}</span>
      {showArrow && <FaArrowRight className="transition-arrow" style={{ transition: 'transform 0.3s ease' }} />}
    </button>
  );
};

export default Button;

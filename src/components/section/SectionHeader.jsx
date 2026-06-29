import React from 'react';

export const SectionHeader = ({
  title,
  subtitle,
  align = 'center',
  className = ''
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-5 ${isCenter ? 'text-center' : 'text-start'} ${className}`}>
      {subtitle && (
        <span className="section-subtitle d-block mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="section-title mb-3">
        {title}
      </h2>
      <div 
        className="decorative-line" 
        style={{ 
          margin: isCenter ? '1.5rem auto' : '1.5rem 0',
          background: isCenter 
            ? 'linear-gradient(90deg, transparent 0%, var(--color-primary) 50%, transparent 100%)'
            : 'linear-gradient(90deg, var(--color-primary) 0%, transparent 100%)'
        }}
      />
    </div>
  );
};

export default SectionHeader;

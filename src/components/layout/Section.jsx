import React from 'react';

const Section = ({ title, subtitle, children, className = '' }) => {
  return (
    <section className={`mb-8 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h2 className="font-heading text-xl font-semibold text-foreground">{title}</h2>
          )}
          {subtitle && (
            <p className="text-sm text-muted-foreground font-caption">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
};

export default Section;



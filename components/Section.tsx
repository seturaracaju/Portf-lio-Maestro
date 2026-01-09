import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  centered?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, className = "", children, centered = false }) => {
  return (
    <section id={id} className={`w-full py-16 md:py-20 px-6 ${className}`}>
      <div className={`max-w-3xl mx-auto ${centered ? 'text-center' : ''}`}>
        {children}
      </div>
    </section>
  );
};
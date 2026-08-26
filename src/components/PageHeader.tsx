import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="flex flex-col items-center mb-6 text-center">
      <div className="flex justify-center mb-1">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-eecol-blue drop-shadow-xl eecol-logo-tilt">
          <circle cx="12" cy="12" r="11.35" fill="white" stroke="currentColor" strokeWidth="2" />
          <rect x="4" y="4" width="4" height="16" rx="1" fill="currentColor" />
          <path d="M 8,6.5 C 12,5.5 16,7.5 20,6.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 8,12 C 12,11 16,13 20,12" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 8,17.5 C 12,16.5 16,18.5 20,17.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
      <h1 className="text-3xl font-black mb-1 header-gradient uppercase tracking-tighter">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm font-medium text-eecol-blue uppercase tracking-widest">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default PageHeader;

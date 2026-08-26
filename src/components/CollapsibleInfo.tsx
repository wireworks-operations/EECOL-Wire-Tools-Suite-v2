import React, { useState } from 'react';

interface CollapsibleInfoProps {
  title: string;
  children: React.ReactNode;
  icon?: string;
  defaultOpen?: boolean;
}

export const CollapsibleInfo: React.FC<CollapsibleInfoProps> = ({
  title,
  children,
  icon = '💡',
  defaultOpen = false
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-3xl shadow-xl border border-eecol-blue/20 overflow-hidden transition-all duration-300 mb-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Toggle ${title}`}
        className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-eecol-blue/50 rounded-3xl"
      >
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{icon}</span>
          <span className="font-bold text-eecol-blue dark:text-blue-400 uppercase tracking-tight text-sm sm:text-base">
            {title}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-gray-500 uppercase">
            {isOpen ? 'Hide' : 'Show Details'}
          </span>
          <span className={`transform transition-transform duration-200 text-eecol-blue ${isOpen ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 pt-1 border-t border-gray-100 dark:border-slate-700 animate-entrance">
          {children}
        </div>
      )}
    </div>
  );
};

export default CollapsibleInfo;

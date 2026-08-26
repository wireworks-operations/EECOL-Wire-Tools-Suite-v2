import React, { useState, useCallback } from 'react';
import { ToastContext, ToastMessage, ToastType } from './ToastContext';

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = crypto.randomUUID();
    setToasts(prev => [...prev, { id, type, message }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-2 max-w-sm w-full px-4 pointer-events-none">
        {toasts.map(toast => {
          let bg = 'bg-slate-800 text-white border-slate-700';
          let icon = 'ℹ️';
          if (toast.type === 'success') {
            bg = 'bg-emerald-600 text-white border-emerald-500';
            icon = '✅';
          } else if (toast.type === 'error') {
            bg = 'bg-rose-600 text-white border-rose-500';
            icon = '⚠️';
          } else if (toast.type === 'warning') {
            bg = 'bg-amber-600 text-white border-amber-500';
            icon = '⚡';
          }

          return (
            <div
              key={toast.id}
              role="alert"
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-3xl shadow-2xl border ${bg} backdrop-blur-md transition-all duration-300 transform animate-entrance text-xs font-bold uppercase tracking-wider`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{icon}</span>
                <span>{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                aria-label="Close notification"
                className="ml-4 opacity-70 hover:opacity-100 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;

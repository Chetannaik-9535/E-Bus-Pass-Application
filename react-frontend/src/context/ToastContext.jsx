import React, { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext();

/**
 * ToastProvider renders crisp, non-blocking enterprise toast notifications
 * in the bottom-right corner whenever forms submit, sessions change, or errors occur.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success', title = '') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type, title }]);
      setTimeout(() => {
        removeToast(id);
      }, 4500);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Floating Toast Stack */}
      <div
        aria-live="polite"
        className="fixed right-5 bottom-5 z-[1200] flex max-w-sm flex-col gap-2.5"
      >
        {toasts.map((toast) => {
          const isError = toast.type === 'error';
          const isInfo = toast.type === 'info';
          return (
            <div
              key={toast.id}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 shadow-xl backdrop-blur-md transition-all duration-300 ${
                isError
                  ? 'border-red-500/30 bg-white/95 text-red-700 dark:bg-slate-900/95 dark:text-red-300'
                  : isInfo
                  ? 'border-orange-500/30 bg-white/95 text-slate-800 dark:bg-slate-900/95 dark:text-slate-100'
                  : 'border-teal-500/35 bg-white/95 text-slate-900 dark:bg-slate-900/95 dark:text-slate-100'
              }`}
              style={{ animation: 'fadeSlideUp 0.25s ease-out both' }}
            >
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  isError ? 'bg-red-500' : isInfo ? 'bg-orange-500' : 'bg-teal-600'
                }`}
              >
                {isError ? '!' : isInfo ? 'i' : '✓'}
              </span>
              <div className="flex-1 text-sm">
                {toast.title && <div className="font-bold leading-tight">{toast.title}</div>}
                <div className="mt-0.5 text-xs leading-relaxed opacity-90">{toast.message}</div>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

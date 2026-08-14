'use client';

import { createContext, useContext, useMemo, useState } from 'react';

const InteractiveContext = createContext(null);

export function InteractiveProvider({ initialLanguage, children }) {
  const [defaultMessage, setDefaultMessage] = useState('');

  const value = useMemo(
    () => ({
      language: initialLanguage,
      defaultMessage,
      setDefaultMessage,
    }),
    [defaultMessage, initialLanguage],
  );

  return <InteractiveContext.Provider value={value}>{children}</InteractiveContext.Provider>;
}

export function useInteractive() {
  const context = useContext(InteractiveContext);

  if (!context) {
    throw new Error('useInteractive must be used inside InteractiveProvider');
  }

  return context;
}


"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface BiometricContextType {
  isUnlocked: boolean;
  lock: () => void;
  unlock: () => void;
}

const BiometricContext = createContext<BiometricContextType | undefined>(undefined);

export function BiometricProvider({ children }: { children: ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState(false);

  const lock = () => setIsUnlocked(false);
  const unlock = () => setIsUnlocked(true);

  return (
    <BiometricContext.Provider value={{ isUnlocked, lock, unlock }}>
      {children}
    </BiometricContext.Provider>
  );
}

export function useBiometric() {
  const context = useContext(BiometricContext);
  if (context === undefined) {
    throw new Error('useBiometric must be used within a BiometricProvider');
  }
  return context;
}

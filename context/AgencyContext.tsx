'use client';

import { createContext, useContext, useState } from 'react';
import { INITIAL_SIGNALS } from '@/lib/data';

const AgencyContext = createContext(null);

export function AgencyProvider({ children }) {
  const [view, setView] = useState('landing');
  const [activeTab, setActiveTab] = useState('probability');
  const [targetName, setTargetName] = useState('Canteen Crush');

  const [probability, setProbability] = useState(68);
  const [delusionScore, setDelusionScore] = useState(74);
  const [signals, setSignals] = useState(INITIAL_SIGNALS);

  return (
    <AgencyContext.Provider
      value={{
        view, setView,
        activeTab, setActiveTab,
        targetName, setTargetName,
        probability, setProbability,
        delusionScore, setDelusionScore,
        signals, setSignals,
      }}
    >
      {children}
    </AgencyContext.Provider>
  );
}

export function useAgency() {
  const ctx = useContext(AgencyContext);
  if (!ctx) throw new Error('useAgency must be used inside AgencyProvider');
  return ctx;
}
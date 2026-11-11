'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  getConsentServerSnapshot,
  getConsentSnapshot,
  saveConsent,
  subscribeConsent,
  type ConsentChoice,
} from '@/lib/consent';

interface ConsentContextValue {
  choice: ConsentChoice | null;
  /** False during SSR and the first client render, so nothing flashes wrongly. */
  hydrated: boolean;
  bannerOpen: boolean;
  acceptAll: () => void;
  essentialOnly: () => void;
  reopen: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

const noopSubscribe = () => () => {};

export default function ConsentProvider({ children }: { children: React.ReactNode }) {
  const choice = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const [reopened, setReopened] = useState(false);

  const acceptAll = useCallback(() => {
    saveConsent('all');
    setReopened(false);
  }, []);

  const essentialOnly = useCallback(() => {
    saveConsent('essential');
    setReopened(false);
  }, []);

  const reopen = useCallback(() => setReopened(true), []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      choice,
      hydrated,
      bannerOpen: hydrated && (choice === null || reopened),
      acceptAll,
      essentialOnly,
      reopen,
    }),
    [choice, hydrated, reopened, acceptAll, essentialOnly, reopen]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent must be used inside ConsentProvider');
  }
  return context;
}
